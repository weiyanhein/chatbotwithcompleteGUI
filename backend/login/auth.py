from fastapi import APIRouter, HTTPException,Request,status
from pydantic import BaseModel, EmailStr
from backend.database import user_collection
from models import UserLogin, UserRegister,UserSignUpLogin,UserSignUpRegister,OAuthLogin,UpdateProfileModel
import hashlib
import random
import string
import smtplib
from email.mime.text import MIMEText
from typing import Literal
from passlib.context import CryptContext
router = APIRouter()

# Password hashing
def hash_password(password: str):
    return hashlib.sha256(password.encode()).hexdigest()

# Generate random password
def generate_random_password(length=10):
    return ''.join(random.choices(string.ascii_letters + string.digits, k=length))

# Simulated email sender (Replace this with real SMTP settings)
def send_email(to_email: str, new_password: str):
    print(f"Simulating sending email to {to_email} with new password: {new_password}")
    # Uncomment and configure this part if you want real email sending
    """
    msg = MIMEText(f"Your new password is: {new_password}")
    msg['Subject'] = 'Password Reset'
    msg['From'] = 'your@email.com'
    msg['To'] = to_email

    with smtplib.SMTP('smtp.example.com', 587) as server:
        server.starttls()
        server.login('your@email.com', 'yourpassword')
        server.send_message(msg)
    """

# Register
@router.post("/register")
def register(user: UserRegister):
    if user_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = hash_password(user.password)
    user_collection.insert_one({"email": user.email, "password": hashed})
    return {"message": "User registered successfully"}

# Login
@router.post("/login")
def login(user: UserLogin):
    found_user = user_collection.find_one({"email": user.email})
    if not found_user:
        raise HTTPException(status_code=404, detail="User not found")

    if found_user["password"] != hash_password(user.password):
        raise HTTPException(status_code=401, detail="Incorrect password")

    return {"message": "Login successful", "email": found_user["email"]}

# Forgot Password
@router.post("/forgot-password")
def forgot_password(email: EmailStr):
    user = user_collection.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    new_password = generate_random_password()
    hashed_new_password = hash_password(new_password)
    user_collection.update_one({"email": email}, {"$set": {"password": hashed_new_password}})

    send_email(email, new_password)

    return {"message": "New password has been sent to your email (simulated)"}

@router.post("/usersignupregister")
def user_signupregrister(user: UserSignUpRegister):
    if user.password != user.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")

    if user_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_pw = hash_password(user.password)
    user_data = {
        "name": user.name,
        "age": user.age,
        "gender": user.gender,
        "skin_type": user.skin_type,
        "email": user.email,
        "password": hashed_pw,
        "auth_type": "email"
    }
    user_collection.insert_one(user_data)
    return {"message": "User registered successfully"}

@router.post("/usersignuplogin")
def user_signuplogin(user: UserSignUpLogin):
    found_user = user_collection.find_one({"email": user.email})
    if not found_user:
        raise HTTPException(status_code=404, detail="User not found")

    if found_user["auth_type"] != "email":
        raise HTTPException(status_code=400, detail="Use correct login method")

    if found_user["password"] != hash_password(user.password):
        raise HTTPException(status_code=401, detail="Incorrect password")

    # Return full user profile
    return {
        "message": "Login successful",
        "user": {
            "name": found_user["name"],
            "age": found_user["age"],
            "gender": found_user["gender"],
            "skin_type": found_user["skin_type"],
            "email": found_user["email"]
        }
    }



@router.post("/oauth-auth")
def oauth_auth(data: OAuthLogin):
    hashed_token = hash_password(data.password)
    existing_user = user_collection.find_one({"email": data.email})

    if existing_user:
        # ✅ Check for mismatched provider
        if existing_user.get("auth_type") != data.provider:
            user_collection.update_one(
                {"email": data.email},
                {"$set": {
                    "auth_type": data.provider,
                    "provider_token": hashed_token
                }}
            )
        else:
            if existing_user.get("provider_token") != hashed_token:
                raise HTTPException(status_code=401, detail="Invalid token")

        # ✅ Login success
        updated_user = user_collection.find_one({"email": data.email})
        return {
            "message": f"Login successful with {data.provider}",
            "user": {
                "name": updated_user.get("name", ""),
                "age": updated_user.get("age", ""),
                "gender": updated_user.get("gender", ""),
                "skin_type": updated_user.get("skin_type", ""),
                "email": updated_user["email"]
            }
        }

    # ✅ Register new user with minimal info (only email/password/provider)
    new_user = {
        "email": data.email,
        "auth_type": data.provider,
        "provider_token": hashed_token,
        "name": "",
        "age": "",
        "gender": "",
        "skin_type": ""
    }

    user_collection.insert_one(new_user)

    return {
        "message": f"User registered and logged in with {data.provider}",
        "user": {
            "name": "",
            "age": "",
            "gender": "",
            "skin_type": "",
            "email": new_user["email"]
        }
    }






@router.put("/update-profile")
def update_profile(data: UpdateProfileModel):
    result = user_collection.update_one(
        {"email": data.email},
        {"$set": {
            "name": data.name,
            "age": data.age,
            "gender": data.gender,
            "skin_type": data.skin_type
        }}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {"message": "Profile updated successfully"}