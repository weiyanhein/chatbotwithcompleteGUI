
    
from pydantic import BaseModel, EmailStr
from typing import Literal
from typing import Optional
class UserRegister(BaseModel):
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

# Full signup model
class UserSignUpRegister(BaseModel):
    name: str
    age: int
    gender: Literal["male", "female"]
    skin_type: str
    email: EmailStr
    password: str
    confirm_password: str
class UserSignUpLogin(BaseModel):
    name: str
    age: int
    gender: Literal["male", "female"]
    skin_type: str
    email: EmailStr
    password: str
    confirm_password: str
    
class OAuthLogin(BaseModel):
    email: EmailStr
    password: str
    provider: Literal["google", "facebook"]
    name: Optional[str] = ""
    age: Optional[str] = ""
    gender: Optional[str] = ""
    skin_type: Optional[str] = ""

class UpdateProfileModel(BaseModel):
    email: EmailStr
    name: str
    age: int
    gender: Literal["male", "female"]
    skin_type: str

