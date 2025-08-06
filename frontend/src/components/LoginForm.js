// // // import { useState } from 'react';
// // // import { FiMail, FiLock, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
// // // import './LoginForm.css';
// // // import BeautyForm from './BeautyForm';

// // // const LoginForm = ({ onClose, onLoginSuccess }) => {
// // //     const [formData, setFormData] = useState({
// // //         email: '',
// // //         password: ''
// // //     });
// // //     const [showPassword, setShowPassword] = useState(false);
// // //     const [error, setError] = useState('');
// // //     const [isLoading, setIsLoading] = useState(false);
// // //     const [showSignupForm, setShowSignupForm] = useState(false);

// // //     const handleChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData(prev => ({
// // //             ...prev,
// // //             [name]: value
// // //         }));
// // //     };

// // //     const handleSubmit = async (e) => {
// // //         e.preventDefault();
// // //         setError('');

// // //         if (!formData.email || !formData.password) {
// // //             setError('Please fill in all fields');
// // //             return;
// // //         }

// // //         if (!/\S+@\S+\.\S+/.test(formData.email)) {
// // //             setError('Please enter a valid email address');
// // //             return;
// // //         }

// // //         setIsLoading(true);

// // //         try {
// // //             const response = await mockLoginApi(formData.email, formData.password);
// // //             onLoginSuccess(response);
// // //         } catch (err) {
// // //             setError(err.message || 'Login failed. Please try again.');
// // //         } finally {
// // //             setIsLoading(false);
// // //         }
// // //     };

// // //     const mockLoginApi = (email, password) => {
// // //         return new Promise((resolve, reject) => {
// // //             setTimeout(() => {
// // //                 if (email === 'user@example.com' && password === 'password123') {
// // //                     resolve({
// // //                         id: 1,
// // //                         name: 'Beauty User',
// // //                         email: email,
// // //                         token: 'mock-jwt-token'
// // //                     });
// // //                 } else {
// // //                     reject(new Error('Invalid email or password'));
// // //                 }
// // //             }, 1500);
// // //         });
// // //     };

// // //     if (showSignupForm) {
// // //         return <BeautyForm onClose={() => setShowSignupForm(false)} />;
// // //     }

// // //     return (
// // //         <div className="login-modal-overlay">
// // //             <div className="login-modal">
// // //                 <button className="close-btn" onClick={onClose}>
// // //                     <FiX size={24} />
// // //                 </button>

// // //                 <div className="login-header">
// // //                     <h2>Welcome Back</h2>
// // //                     <p>Sign in to continue your beauty journey</p>
// // //                 </div>

// // //                 {error && <div className="error-message">{error}</div>}

// // //                 <form onSubmit={handleSubmit} className="login-form">
// // //                     <div className="form-group">
// // //                         <label>Email</label>
// // //                         <div className="input-wrapper">
// // //                             <FiMail className="input-icon" />
// // //                             <input
// // //                                 type="email"
// // //                                 name="email"
// // //                                 value={formData.email}
// // //                                 onChange={handleChange}
// // //                                 placeholder="your@email.com"
// // //                                 required
// // //                             />
// // //                         </div>
// // //                     </div>

// // //                     <div className="form-group">
// // //                         <label>Password</label>
// // //                         <div className="input-wrapper">
// // //                             <FiLock className="input-icon" />
// // //                             <input
// // //                                 type={showPassword ? "text" : "password"}
// // //                                 name="password"
// // //                                 value={formData.password}
// // //                                 onChange={handleChange}
// // //                                 placeholder="••••••••"
// // //                                 required
// // //                             />
// // //                             <button
// // //                                 type="button"
// // //                                 className="password-toggle"
// // //                                 onClick={() => setShowPassword(!showPassword)}
// // //                             >
// // //                                 {showPassword ? <FiEyeOff /> : <FiEye />}
// // //                             </button>
// // //                         </div>
// // //                     </div>

// // //                     <div className="form-options">
// // //                         <label className="remember-me">
// // //                             <input type="checkbox" /> Remember me
// // //                         </label>
// // //                         <button type="button" className="forgot-password">
// // //                             Forgot password?
// // //                         </button>
// // //                     </div>

// // //                     <button
// // //                         type="submit"
// // //                         className="login-btn"
// // //                         disabled={isLoading}
// // //                     >
// // //                         {isLoading ? 'Signing in...' : 'Log In'}
// // //                     </button>

// // //                     <div className="signup-link">
// // //                       Create new account? 
// // //                         <button
// // //                             type="button"
// // //                             onClick={() => setShowSignupForm(true)}
// // //                         >
// // //                             Sign up
// // //                         </button>
// // //                     </div>
// // //                 </form>
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // export default LoginForm;
// // // //my login testing 


// // import { useState } from 'react';
// // import { FiMail, FiLock, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
// // import './LoginForm.css'; // Your existing CSS file for LoginForm

// // // LoginForm component for user sign-in
// // const LoginForm = ({ onClose, onLoginSuccess, onShowSignup, onForgotPassword }) => {
// //     const [formData, setFormData] = useState({
// //         email: '',
// //         password: ''
// //     });
// //     const [showPassword, setShowPassword] = useState(false);
// //     const [error, setError] = useState('');
// //     const [isLoading, setIsLoading] = useState(false);

// //     // Handles input field changes
// //     const handleChange = (e) => {
// //         const { name, value } = e.target;
// //         setFormData(prev => ({
// //             ...prev,
// //             [name]: value
// //         }));
// //     };

// //     // Handles form submission for login
// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setError(''); // Clear previous errors

// //         // Client-side validation
// //         if (!formData.email || !formData.password) {
// //             setError('Please fill in all fields');
// //             return;
// //         }
// //         if (!/\S+@\S+\.\S+/.test(formData.email)) {
// //             setError('Please enter a valid email address');
// //             return;
// //         }

// //         setIsLoading(true); // Show loading indicator

// //         try {
// //             // Construct payload matching your backend's UserSignUpLogin Pydantic model.
// //             // skin_type is REMOVED from payload. Dummy values for other required fields.
// //             const loginPayload = {
// //                 email: formData.email,
// //                 password: formData.password,
// //                 name: "dummy", // Required by UserSignUpLogin model
// //                 age: 0,        // Required by UserSignUpLogin model (int)
// //                 gender: "female", // Required by UserSignUpLogin model (Literal: "male" or "female")
// //                 confirm_password: formData.password // Required, must match password
// //             };

// //             const response = await fetch('http://localhost:8000/usersignuplogin', {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                 },
// //                 body: JSON.stringify(loginPayload),
// //             });

// //             if (!response.ok) {
// //                 const errorData = await response.json();
// //                 // If backend returns a specific error message, use it, otherwise a generic one
// //                 throw new Error(errorData.detail || 'Login failed. Please try again.');
// //             }

// //             const data = await response.json();
// //             onLoginSuccess(data); // Call parent handler on successful login
// //         } catch (err) {
// //             setError(err.message || 'Login failed. Please try again.');
// //         } finally {
// //             setIsLoading(false); // Hide loading indicator
// //         }
// //     };

// //     return (
// //         <div className="login-modal-overlay">
// //             <div className="login-modal">
// //                 <button className="close-btn" onClick={onClose}>
// //                     <FiX size={24} />
// //                 </button>

// //                 <div className="login-header">
// //                     <h2>Welcome Back</h2>
// //                     <p>Sign in to continue your beauty journey</p>
// //                 </div>

// //                 {error && <div className="error-message">{error}</div>}

// //                 <form onSubmit={handleSubmit} className="login-form">
// //                     <div className="form-group">
// //                         <label>Email</label>
// //                         <div className="input-wrapper">
// //                             <FiMail className="input-icon" />
// //                             <input
// //                                 type="email"
// //                                 name="email"
// //                                 value={formData.email}
// //                                 onChange={handleChange}
// //                                 placeholder="your@email.com"
// //                                 required
// //                             />
// //                         </div>
// //                     </div>

// //                     <div className="form-group">
// //                         <label>Password</label>
// //                         <div className="input-wrapper">
// //                             <FiLock className="input-icon" />
// //                             <input
// //                                 type={showPassword ? "text" : "password"}
// //                                 name="password"
// //                                 value={formData.password}
// //                                 onChange={handleChange}
// //                                 placeholder="••••••••"
// //                                 required
// //                             />
// //                             <button
// //                                 type="button"
// //                                 className="password-toggle"
// //                                 onClick={() => setShowPassword(!showPassword)}
// //                             >
// //                                 {showPassword ? <FiEyeOff /> : <FiEye />}
// //                             </button>
// //                         </div>
// //                     </div>

// //                     <div className="form-options">
// //                         <label className="remember-me">
// //                             <input type="checkbox" /> Remember me
// //                         </label>
// //                         <button type="button" className="forgot-password" onClick={onForgotPassword}>
// //                             Forgot password?
// //                         </button>
// //                     </div>

// //                     <button
// //                         type="submit"
// //                         className="login-btn"
// //                         disabled={isLoading}
// //                     >
// //                         {isLoading ? 'Signing in...' : 'Log In'}
// //                     </button>

// //                     <div className="signup-link">
// //                         <p>Create new account?</p>
// //                         <button
// //                             type="button"
// //                             onClick={onShowSignup} 
// //                         >
// //                             Sign up
// //                         </button>
// //                     </div>
// //                 </form>
// //             </div>
// //         </div>
// //     );
// // };

// // export default LoginForm;

// // // import { useState } from 'react';
// // // import { FiMail, FiLock, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
// // // import './LoginForm.css';
// // // import BeautyForm from './BeautyForm';

// // // const LoginForm = ({ onClose, onLoginSuccess }) => {
// // //     const [formData, setFormData] = useState({
// // //         email: '',
// // //         password: ''
// // //     });
// // //     const [showPassword, setShowPassword] = useState(false);
// // //     const [error, setError] = useState('');
// // //     const [isLoading, setIsLoading] = useState(false);
// // //     const [showSignupForm, setShowSignupForm] = useState(false);

// // //     const handleChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData(prev => ({
// // //             ...prev,
// // //             [name]: value
// // //         }));
// // //     };

// // //     const handleSubmit = async (e) => {
// // //         e.preventDefault();
// // //         setError('');

// // //         if (!formData.email || !formData.password) {
// // //             setError('Please fill in all fields');
// // //             return;
// // //         }

// // //         if (!/\S+@\S+\.\S+/.test(formData.email)) {
// // //             setError('Please enter a valid email address');
// // //             return;
// // //         }

// // //         setIsLoading(true);

// // //         try {
// // //             const response = await mockLoginApi(formData.email, formData.password);
// // //             onLoginSuccess(response);
// // //         } catch (err) {
// // //             setError(err.message || 'Login failed. Please try again.');
// // //         } finally {
// // //             setIsLoading(false);
// // //         }
// // //     };

// // //     const mockLoginApi = (email, password) => {
// // //         return new Promise((resolve, reject) => {
// // //             setTimeout(() => {
// // //                 if (email === 'user@example.com' && password === 'password123') {
// // //                     resolve({
// // //                         id: 1,
// // //                         name: 'Beauty User',
// // //                         email: email,
// // //                         token: 'mock-jwt-token'
// // //                     });
// // //                 } else {
// // //                     reject(new Error('Invalid email or password'));
// // //                 }
// // //             }, 1500);
// // //         });
// // //     };

// // //     if (showSignupForm) {
// // //         return <BeautyForm onClose={() => setShowSignupForm(false)} />;
// // //     }

// // //     return (
// // //         <div className="login-modal-overlay">
// // //             <div className="login-modal">
// // //                 <button className="close-btn" onClick={onClose}>
// // //                     <FiX size={24} />
// // //                 </button>

// // //                 <div className="login-header">
// // //                     <h2>Welcome Back</h2>
// // //                     <p>Sign in to continue your beauty journey</p>
// // //                 </div>

// // //                 {error && <div className="error-message">{error}</div>}

// // //                 <form onSubmit={handleSubmit} className="login-form">
// // //                     <div className="form-group">
// // //                         <label>Email</label>
// // //                         <div className="input-wrapper">
// // //                             <FiMail className="input-icon" />
// // //                             <input
// // //                                 type="email"
// // //                                 name="email"
// // //                                 value={formData.email}
// // //                                 onChange={handleChange}
// // //                                 placeholder="your@email.com"
// // //                                 required
// // //                             />
// // //                         </div>
// // //                     </div>

// // //                     <div className="form-group">
// // //                         <label>Password</label>
// // //                         <div className="input-wrapper">
// // //                             <FiLock className="input-icon" />
// // //                             <input
// // //                                 type={showPassword ? "text" : "password"}
// // //                                 name="password"
// // //                                 value={formData.password}
// // //                                 onChange={handleChange}
// // //                                 placeholder="••••••••"
// // //                                 required
// // //                             />
// // //                             <button
// // //                                 type="button"
// // //                                 className="password-toggle"
// // //                                 onClick={() => setShowPassword(!showPassword)}
// // //                             >
// // //                                 {showPassword ? <FiEyeOff /> : <FiEye />}
// // //                             </button>
// // //                         </div>
// // //                     </div>

// // //                     <div className="form-options">
// // //                         <label className="remember-me">
// // //                             <input type="checkbox" /> Remember me
// // //                         </label>
// // //                         <button type="button" className="forgot-password">
// // //                             Forgot password?
// // //                         </button>
// // //                     </div>

// // //                     <button
// // //                         type="submit"
// // //                         className="login-btn"
// // //                         disabled={isLoading}
// // //                     >
// // //                         {isLoading ? 'Signing in...' : 'Log In'}
// // //                     </button>

// // //                     <div className="signup-link">
// // //                         Create new account?
// // //                         <button
// // //                             type="button"
// // //                             onClick={() => setShowSignupForm(true)}
// // //                         >
// // //                             Sign up
// // //                         </button>
// // //                     </div>
// // //                 </form>
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // export default LoginForm;

// // import { useState } from 'react';
// // import { FiMail, FiLock, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
// // import './LoginForm.css';
// // import BeautyForm from './BeautyForm';
// // import ChatBot from './ChatBot';

// // const LoginForm = ({ onClose, onLoginSuccess }) => {
// //     const [formData, setFormData] = useState({
// //         email: '',
// //         password: ''
// //     });
// //     const [showPassword, setShowPassword] = useState(false);
// //     const [error, setError] = useState('');
// //     const [isLoading, setIsLoading] = useState(false);
// //     const [showSignupForm, setShowSignupForm] = useState(false);
// //     const [showChatBot, setShowChatBot] = useState(false);
// //     const [userData, setUserData] = useState(null);

// //     const handleChange = (e) => {
// //         const { name, value } = e.target;
// //         setFormData(prev => ({
// //             ...prev,
// //             [name]: value
// //         }));
// //     };

// //     const handleSubmit = async (e) => {
// //   e.preventDefault();
// //   setError('');

// //   if (!formData.email || !formData.password) {
// //     setError('Please fill in all fields');
// //     return;
// //   }

// //   if (!/\S+@\S+\.\S+/.test(formData.email)) {
// //     setError('Please enter a valid email address');
// //     return;
// //   }

// //   setIsLoading(true);

// //   try {
// //     const response = await fetch('http://localhost:8000/usersignuplogin', {
// //       method: 'POST',
// //       headers: {
// //         'Content-Type': 'application/json',
// //       },
// //       body: JSON.stringify({
// //         email: formData.email,
// //         password: formData.password,
// //       }),
// //     });

// //     if (!response.ok) {
// //       const errorData = await response.json();
// //       throw new Error(errorData.detail || 'Login failed.');
// //     }

// //     const data = await response.json();

// //     setUserData(data);
// //     setShowChatBot(true); // Pass user data to parent component
// //   } catch (err) {
// //     setError(err.message || 'Login failed. Please try again.');
// //   } finally {
// //     setIsLoading(false);
// //   }
// // };


// //     const mockLoginApi = (email, password) => {
// //         return new Promise((resolve, reject) => {
// //             setTimeout(() => {
// //                 if (email === 'user@example.com' && password === 'password123') {
// //                     resolve({
// //                         id: 1,
// //                         name: 'Beauty User',
// //                         email: email,
// //                         token: 'mock-jwt-token'
// //                     });
// //                 } else {
// //                     reject(new Error('Invalid email or password'));
// //                 }
// //             }, 1500);
// //         });
// //     };

// //     if (showSignupForm) {
// //         return <BeautyForm onClose={() => setShowSignupForm(false)} />;
// //     }

// //     if (showChatBot) {
// //         return (
// //           <ChatBot
// //             userData={{
// //               name: userData.name,
// //               age: userData.age,
// //               gender: userData.gender,
// //             }}
// //             onClose={() => {
// //               setShowChatBot(false);
// //               onClose();
// //             }}
// //           />
// //         );
// //     }

// //     return (
// //         <div className="login-modal-overlay">
// //             <div className="login-modal">
// //                 <button className="close-btn" onClick={onClose}>
// //                     <FiX size={24} />
// //                 </button>

// //                 <div className="login-header">
// //                     <h2>Welcome Back</h2>
// //                     <p>Sign in to continue your beauty journey</p>
// //                 </div>

// //                 {error && <div className="error-message">{error}</div>}

// //                 <form onSubmit={handleSubmit} className="login-form">
// //                     <div className="form-group">
// //                         <label>Email</label>
// //                         <div className="input-wrapper">
// //                             <FiMail className="input-icon" />
// //                             <input
// //                                 type="email"
// //                                 name="email"
// //                                 value={formData.email}
// //                                 onChange={handleChange}
// //                                 placeholder="your@email.com"
// //                                 required
// //                             />
// //                         </div>
// //                     </div>

// //                     <div className="form-group">
// //                         <label>Password</label>
// //                         <div className="input-wrapper">
// //                             <FiLock className="input-icon" />
// //                             <input
// //                                 type={showPassword ? "text" : "password"}
// //                                 name="password"
// //                                 value={formData.password}
// //                                 onChange={handleChange}
// //                                 placeholder="••••••••"
// //                                 required
// //                             />
// //                             <button
// //                                 type="button"
// //                                 className="password-toggle"
// //                                 onClick={() => setShowPassword(!showPassword)}
// //                             >
// //                                 {showPassword ? <FiEyeOff /> : <FiEye />}
// //                             </button>
// //                         </div>
// //                     </div>

// //                     <div className="form-options">
// //                         <label className="remember-me">
// //                             <input type="checkbox" /> Remember me
// //                         </label>
// //                         <button type="button" className="forgot-password">
// //                             Forgot password?
// //                         </button>
// //                     </div>

// //                     <button
// //                         type="submit"
// //                         className="login-btn"
// //                         disabled={isLoading}
// //                     >
// //                         {isLoading ? 'Signing in...' : 'Log In'}
// //                     </button>

// //                     <div className="signup-link">
// //                         Create new account?
// //                         <button
// //                             type="button"
// //                             onClick={() => setShowSignupForm(true)}
// //                         >
// //                             Sign up
// //                         </button>
// //                     </div>
// //                 </form>
// //             </div>
// //         </div>
// //     );
// // };

// // export default LoginForm;

// // import { useState } from 'react';
// // import { FiMail, FiLock, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
// // import './LoginForm.css';
// // import BeautyForm from './BeautyForm';
// // import ChatBot from './ChatBot';

// // const LoginForm = ({ onClose, onLoginSuccess }) => {
// //   const [formData, setFormData] = useState({ email: '', password: '' });
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [error, setError] = useState('');
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [showSignupForm, setShowSignupForm] = useState(false);
// //   const [showChatBot, setShowChatBot] = useState(false);
// //   const [userData, setUserData] = useState(null);

// //   const [showForgotPassword, setShowForgotPassword] = useState(false);
// //   const [forgotEmail, setForgotEmail] = useState('');
// //   const [forgotSuccess, setForgotSuccess] = useState('');

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData(prev => ({ ...prev, [name]: value }));
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError('');
// //     if (!formData.email || !formData.password) {
// //       setError('Please fill in all fields');
// //       return;
// //     }

// //     if (!/\S+@\S+\.\S+/.test(formData.email)) {
// //       setError('Please enter a valid email address');
// //       return;
// //     }

// //     setIsLoading(true);
// //     try {
// //       const response = await fetch('http://localhost:8000/usersignuplogin', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(formData),
// //       });

// //       if (!response.ok) {
// //         const errorData = await response.json();
// //         throw new Error(errorData.detail || 'Login failed.');
// //       }

// //       const data = await response.json();
// //       setUserData(data);
// //       setShowChatBot(true);
// //     } catch (err) {
// //       setError(err.message || 'Login failed. Please try again.');
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleForgotPassword = async () => {
// //     setError('');
// //     setForgotSuccess('');
// //     if (!forgotEmail || !/\S+@\S+\.\S+/.test(forgotEmail)) {
// //       setError('Please enter a valid email address');
// //       return;
// //     }

// //     try {
// //       const response = await fetch('http://localhost:8000/forgot-password', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ email: forgotEmail }),
// //       });

// //       if (!response.ok) {
// //         const errorData = await response.json();
// //         throw new Error(errorData.detail || 'Failed to reset password.');
// //       }

// //       const data = await response.json();
// //       setForgotSuccess(data.message);
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   if (showSignupForm) return <BeautyForm onClose={() => setShowSignupForm(false)} />;
// //   if (showChatBot) {
// //     return (
// //       <ChatBot
// //         userData={{ name: userData.name, age: userData.age, gender: userData.gender }}
// //         onClose={() => {
// //           setShowChatBot(false);
// //           onClose();
// //         }}
// //       />
// //     );
// //   }

// //   return (
// //     <div className="login-modal-overlay">
// //       <div className="login-modal">
// //         <button className="close-btn" onClick={onClose}><FiX size={24} /></button>
// //         <div className="login-header">
// //           <h2>Welcome Back</h2>
// //           <p>Sign in to continue your beauty journey</p>
// //         </div>

// //         {error && <div className="error-message">{error}</div>}
// //         {forgotSuccess && <div className="success-message">{forgotSuccess}</div>}

// //         <form onSubmit={handleSubmit} className="login-form">
// //           <div className="form-group">
// //             <label>Email</label>
// //             <div className="input-wrapper">
// //               <FiMail className="input-icon" />
// //               <input
// //                 type="email"
// //                 name="email"
// //                 value={formData.email}
// //                 onChange={handleChange}
// //                 placeholder="your@email.com"
// //                 required
// //               />
// //             </div>
// //           </div>

// //           <div className="form-group">
// //             <label>Password</label>
// //             <div className="input-wrapper">
// //               <FiLock className="input-icon" />
// //               <input
// //                 type={showPassword ? "text" : "password"}
// //                 name="password"
// //                 value={formData.password}
// //                 onChange={handleChange}
// //                 placeholder="••••••••"
// //                 required
// //               />
// //               <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
// //                 {showPassword ? <FiEyeOff /> : <FiEye />}
// //               </button>
// //             </div>
// //           </div>

// //           <div className="form-options">
// //             <label className="remember-me"><input type="checkbox" /> Remember me</label>
// //             <button type="button" className="forgot-password" onClick={() => setShowForgotPassword(true)}>
// //               Forgot password?
// //             </button>
// //           </div>

// //           <button type="submit" className="login-btn" disabled={isLoading}>
// //             {isLoading ? 'Signing in...' : 'Log In'}
// //           </button>

// //           <div className="signup-link">
// //             Create new account?
// //             <button type="button" onClick={() => setShowSignupForm(true)}>Sign up</button>
// //           </div>
// //         </form>
// //       </div>

// //       {/* Forgot Password Modal */}
// //       {showForgotPassword && (
// //         <div className="forgot-modal-overlay">
// //           <div className="forgot-modal">
// //             <h3>Forgot Password</h3>
// //             <p>Enter your email and we’ll send you a new password</p>
// //             <input
// //               type="email"
// //               placeholder="Enter your email"
// //               value={forgotEmail}
// //               onChange={(e) => setForgotEmail(e.target.value)}
// //             />
// //             <div style={{ marginTop: '12px' }}>
// //               <button onClick={handleForgotPassword}>Send New Password</button>
// //               <button
// //                 onClick={() => setShowForgotPassword(false)}
// //                 style={{ backgroundColor: '#ccc', color: '#333', marginLeft: '10px' }}
// //               >
// //                 Cancel
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default LoginForm;
// // ...existing imports
// // LoginForm.js
// import { useState } from 'react';
// import { FiMail, FiLock, FiEye, FiEyeOff, FiX, FiHeart } from 'react-icons/fi';
// import './LoginForm.css';
// import BeautyForm from './BeautyForm';
// import ChatBot from './ChatBot';

// const LoginForm = ({ onClose, onLoginSuccess }) => {
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [showSignupForm, setShowSignupForm] = useState(false);
//   const [showChatBot, setShowChatBot] = useState(false);
//   const [userData, setUserData] = useState(null);

//   const [showForgotPassword, setShowForgotPassword] = useState(false);
//   const [forgotEmail, setForgotEmail] = useState('');
//   const [secretAnswer, setSecretAnswer] = useState('');
//   const [resetAllowed, setResetAllowed] = useState(false);
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmNewPassword, setConfirmNewPassword] = useState('');
//   const [modalError, setModalError] = useState('');
//   const [modalSuccess, setModalSuccess] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     if (!formData.email || !formData.password) {
//       setError('Please fill in all fields');
//       return;
//     }

//     if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       setError('Please enter a valid email address');
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const response = await fetch('http://localhost:8000/usersignuplogin', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Login failed.');
//       }

//       const data = await response.json();
//       setUserData(data);
//       setShowChatBot(true);
//     } catch (err) {
//       setError(err.message || 'Login failed. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleForgotPassword = async () => {
//     setModalError('');
//     setModalSuccess('');
//     if (!forgotEmail || !/\S+@\S+\.\S+/.test(forgotEmail)) {
//       setModalError('Please enter a valid email address');
//       return;
//     }
//     if (!secretAnswer) {
//       setModalError('Please choose the secret brand');
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:8000/forgot-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: forgotEmail, secret: secretAnswer }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Failed to verify.');
//       }

//       setResetAllowed(true);
//       setModalSuccess('Verified! You can now reset your password.');
//     } catch (err) {
//       setModalError(err.message);
//     }
//   };

//   const handleResetPassword = async () => {
//     setModalError('');
//     setModalSuccess('');
//     if (newPassword.length < 8) {
//       setModalError('Password must be at least 8 characters');
//       return;
//     }
//     if (newPassword !== confirmNewPassword) {
//       setModalError('Passwords do not match');
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:8000/update-password', {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: forgotEmail, new_password: newPassword }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Password update failed.');
//       }

//       setModalSuccess('Password updated successfully!');
//       setTimeout(() => setShowForgotPassword(false), 1500);
//     } catch (err) {
//       setModalError(err.message);
//     }
//   };

//   if (showSignupForm) return <BeautyForm onClose={() => setShowSignupForm(false)} />;
//   if (showChatBot) return <ChatBot userData={userData} onClose={() => { setShowChatBot(false); onClose(); }} />;

//   return (
//     <div className="login-modal-overlay">
//       <div className="login-modal">
//         <button className="close-btn" onClick={onClose}><FiX size={24} /></button>
//         <div className="login-header">
//           <h2>Welcome Back</h2>
//           <p>Sign in to continue your beauty journey</p>
//         </div>

//         {error && <div className="error-message">{error}</div>}

//         <form onSubmit={handleSubmit} className="login-form">
//           <div className="form-group">
//             <label>Email</label>
//             <div className="input-wrapper">
//               <FiMail className="input-icon" />
//               <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
//             </div>
//           </div>

//           <div className="form-group">
//             <label>Password</label>
//             <div className="input-wrapper">
//               <FiLock className="input-icon" />
//               <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" required />
//               <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FiEyeOff /> : <FiEye />}</button>
//             </div>
//           </div>

//           <div className="form-options">
//             <button type="button" className="forgot-password" onClick={() => setShowForgotPassword(true)}>Forgot password?</button>
//           </div>

//           <button type="submit" className="login-btn" disabled={isLoading}>{isLoading ? 'Signing in...' : 'Log In'}</button>

//           <div className="signup-link">Create new account? <button type="button" onClick={() => setShowSignupForm(true)}>Sign up</button></div>
//         </form>
//       </div>

//       {showForgotPassword && (
//         <div className="forgot-modal-overlay">
//           <div className="forgot-modal">
//             <h3>Forgot Password</h3>
//             {modalError && <div className="error-message">{modalError}</div>}
//             {modalSuccess && <div className="success-message">{modalSuccess}</div>}

//             {!resetAllowed ? (
//               <>
//                 <p>Enter your email and select your secret brand</p>
//                 <input type="email" placeholder="Enter your email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} />
//                 <div className="beauty-form-group">
//                   <div className="beauty-input-container">
//                     <FiHeart className="beauty-input-icon" />
//                     <select className="beauty-input" value={secretAnswer} onChange={(e) => setSecretAnswer(e.target.value)}>
//                       <option value="">💄 Answer a secret question?</option>
//                       <option value="Maybelline">Maybelline</option>
//                       <option value="L'Oreal">L'Oreal</option>
//                       <option value="Silky Girl">Silky Girl</option>
//                       <option value="Bella">Bella</option>
//                       <option value="Kate Tokyo">Kate Tokyo</option>
//                     </select>
//                   </div>
//                 </div>
//                 <div className="modal-buttons">
//                   <button onClick={handleForgotPassword}>Verify</button>
//                   <button onClick={() => setShowForgotPassword(false)}>Cancel</button>
//                 </div>
//               </>
//             ) : (
//               <>
//                 <p>Set your new password</p>
//                 <input type="password" placeholder="New password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
//                 <input type="password" placeholder="Confirm password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} style={{ marginTop: '10px' }} />
//                 <div className="modal-buttons">
//                   <button onClick={handleResetPassword}>Reset Password</button>
//                   <button onClick={() => setShowForgotPassword(false)}>Cancel</button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // export default LoginForm;
// import { useState } from 'react';
// import { FiMail, FiLock, FiEye, FiEyeOff, FiX, FiHeart } from 'react-icons/fi';
// import './LoginForm.css';
// import BeautyForm from './BeautyForm';
// import ChatBot from './ChatBot';

// const LoginForm = ({ onClose, onLoginSuccess }) => {
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [showSignupForm, setShowSignupForm] = useState(false);
//   const [showChatBot, setShowChatBot] = useState(false);
//   const [userData, setUserData] = useState(null);

//   const [showForgotPassword, setShowForgotPassword] = useState(false);
//   const [forgotEmail, setForgotEmail] = useState('');
//   const [secretAnswer, setSecretAnswer] = useState('');
//   const [resetAllowed, setResetAllowed] = useState(false);
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmNewPassword, setConfirmNewPassword] = useState('');
//   const [forgotSuccess, setForgotSuccess] = useState('');
//   const [forgotError, setForgotError] = useState('');


//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     if (!formData.email || !formData.password) {
//       setError('Please fill in all fields');
//       return;
//     }

//     if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       setError('Please enter a valid email address');
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const response = await fetch('http://localhost:8000/usersignuplogin', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Login failed.');
//       }

//       const data = await response.json();
//       setUserData(data);
//       setShowChatBot(true);
//     } catch (err) {
//       setError(err.message || 'Login failed. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleForgotPassword = async () => {
//     setError('');
//     setForgotSuccess('');
//     if (!forgotEmail || !/\S+@\S+\.\S+/.test(forgotEmail)) {
//       setError('Please enter a valid email address');
//       return;
//     }
//     if (!secretAnswer) {
//       setError('Please select your secret answer');
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:8000/forgot-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: forgotEmail, secret: secretAnswer }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Failed to verify.');
//       }

//       setResetAllowed(true);
//       setForgotSuccess('Verified! You can now reset your password.');
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleResetPassword = async () => {
//     setError('');
//     if (newPassword.length < 8) {
//       setError('Password must be at least 8 characters');
//       return;
//     }
//     if (newPassword !== confirmNewPassword) {
//       setError('Passwords do not match');
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:8000/update-password', {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           email: forgotEmail,
//           new_password: newPassword,
//         }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Password update failed.');
//       }

//       setForgotSuccess('Password updated successfully!');
//       setShowForgotPassword(false);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   if (showSignupForm) return <BeautyForm onClose={() => setShowSignupForm(false)} />;
//   if (showChatBot) {
//     return (
//       <ChatBot
//         userData={{ name: userData.name, age: userData.age, gender: userData.gender }}
//         onClose={() => {
//           setShowChatBot(false);
//           onClose();
//         }}
//       />
//     );
//   }

//   return (
//     <div className="login-modal-overlay">
//       <div className="login-modal">
//         <button className="close-btn" onClick={onClose}><FiX size={24} /></button>
//         <div className="login-header">
//           <h2>Welcome Back</h2>
//           <p>Sign in to continue your beauty journey</p>
//         </div>

//         {error && <div className="error-message">{error}</div>}
//         {forgotSuccess && <div className="success-message">{forgotSuccess}</div>}

//         <form onSubmit={handleSubmit} className="login-form">
//           <div className="form-group">
//             <label>Email</label>
//             <div className="input-wrapper">
//               <FiMail className="input-icon" />
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="your@email.com"
//                 required
//               />
//             </div>
//           </div>

//           <div className="form-group">
//             <label>Password</label>
//             <div className="input-wrapper">
//               <FiLock className="input-icon" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="••••••••"
//                 required
//               />
//               <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
//                 {showPassword ? <FiEyeOff /> : <FiEye />}
//               </button>
//             </div>
//           </div>

//           <div className="form-options">
//             <button type="button" className="forgot-password" onClick={() => setShowForgotPassword(true)}>
//               Forgot password?
//             </button>
//           </div>

//           <button type="submit" className="login-btn" disabled={isLoading}>
//             {isLoading ? 'Signing in...' : 'Log In'}
//           </button>

//           <div className="signup-link">
//             Create new account?
//             <button type="button" onClick={() => setShowSignupForm(true)}>Sign up</button>
//           </div>
//         </form>
//       </div>

//       {/* Forgot Password Modal */}
//       {showForgotPassword && (
//         <div className="forgot-modal-overlay">
//           <div className="forgot-modal-content">
//             <h3>Forgot Password</h3>
//             {!resetAllowed ? (
//               <>
//                 <p>Enter your email and select your secret cosmetic brand</p>
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={forgotEmail}
//                   onChange={(e) => setForgotEmail(e.target.value)}
//                   className="forgot-input"
//                 />

//                 <div className="beauty-form-group">
//                   <div className="beauty-input-container">
//                     <FiHeart className="beauty-input-icon" />
//                     <select
//                       id="secret"
//                       name="secret"
//                       value={secretAnswer}
//                       onChange={(e) => setSecretAnswer(e.target.value)}
//                       className="beauty-input"
//                     >
//                       <option value="">💄 Answer a secret question?</option>
//                       <option value="Maybelline">Maybelline</option>
//                       <option value="L'Oreal">L'Oreal</option>
//                       <option value="Silky Girl">Silky Girl</option>
//                       <option value="Bella">Bella</option>
//                       <option value="Kate Tokyo">Kate Tokyo</option>
//                     </select>
//                   </div>
//                 </div>

//                 <div className="modal-button-group">
//                   <button onClick={handleForgotPassword}>Verify</button>
//                   <button onClick={() => {
//                     setShowForgotPassword(false);
//                     setResetAllowed(false);
//                     setForgotEmail('');
//                     setSecretAnswer('');
//                   }}>Cancel</button>
//                 </div>
//               </>
//             ) : (
//               <>
//                 <p>Set your new password</p>
//                 <input
//                   type="password"
//                   placeholder="New password"
//                   value={newPassword}
//                   onChange={(e) => setNewPassword(e.target.value)}
//                   className="forgot-input"
//                 />
//                 <input
//                   type="password"
//                   placeholder="Confirm new password"
//                   value={confirmNewPassword}
//                   onChange={(e) => setConfirmNewPassword(e.target.value)}
//                   className="forgot-input"
//                 />
//                 <div className="modal-button-group">
//                   <button onClick={handleResetPassword}>Reset Password</button>
//                   <button onClick={() => {
//                     setShowForgotPassword(false);
//                     setResetAllowed(false);
//                     setForgotEmail('');
//                     setSecretAnswer('');
//                     setNewPassword('');
//                     setConfirmNewPassword('');
//                   }}>Cancel</button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LoginForm;


import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiX, FiHeart } from 'react-icons/fi';
import './LoginForm.css';
import BeautyForm from './BeautyForm';

const LoginForm = ({ onClose, onLoginSuccess }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [secretAnswer, setSecretAnswer] = useState('');
  const [resetAllowed, setResetAllowed] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [forgotError, setForgotError] = useState(''); // NEW: for modal-specific errors

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/usersignuplogin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed.');
      }

      const data = await response.json();
      
      // Navigate to chat page with user data
      navigate('/chat', {
        state: {
          userData: {
            name: data.user.name,
            age: data.user.age,
            gender: data.user.gender,
          }
        }
      });
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError('');
    setForgotError('');
    setForgotSuccess('');
    if (!forgotEmail || !/\S+@\S+\.\S+/.test(forgotEmail)) {
      setForgotError('Please enter a valid email address');
      return;
    }
    if (!secretAnswer.trim()) {
      setForgotError('Please enter your favourite cosmetic brand');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail, secret: secretAnswer }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to verify.');
      }

      setResetAllowed(true);
      setForgotSuccess('Verified! You can now reset your password.');
    } catch (err) {
      setForgotError(err.message);
      setSecretAnswer(''); // Clear the secret answer field on error to remove memory
    }
  };

  const handleResetPassword = async () => {
    setForgotError('');
    if (newPassword.length < 8) {
      setForgotError('Password must be at least 8 characters');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setForgotError('Passwords do not match');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/update-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: forgotEmail,
          new_password: newPassword,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Password update failed.');
      }

      setForgotSuccess('Password updated successfully!');
      setShowForgotPassword(false);
    } catch (err) {
      setForgotError(err.message);
    }
  };

  if (showSignupForm) return <BeautyForm onClose={() => setShowSignupForm(false)} onShowLogin={() => setShowSignupForm(false)} />;

  return (
    <div className="login-modal-overlay">
      <div className="login-modal">
        <button className="close-btn" onClick={onClose}><FiX size={24} /></button>
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Sign in to continue your beauty journey</p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {forgotSuccess && <div className="success-message">{forgotSuccess}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
              <FiMail className="input-icon" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <FiLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="form-options">
            <button type="button" className="forgot-password" onClick={() => setShowForgotPassword(true)}>
              Forgot password?
            </button>
          </div>

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Log In'}
          </button>

          <div className="signup-link">
            Create new account?
            <button type="button" onClick={() => setShowSignupForm(true)}>Sign up</button>
          </div>
        </form>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="forgot-modal-overlay">
          <div className="forgot-modal-content">
            <h3>Forgot Password</h3>
            {!resetAllowed ? (
              <>
                <p>Enter your email and your favourite cosmetic brand</p>
                {forgotError && <div className="error-message">{forgotError}</div>}

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="forgot-input"
                />

                <div className="beauty-form-group">
                  <div className="beauty-input-container">
                    <FiHeart className="beauty-input-icon" />
                    <input
                      id="secret"
                      type="text"
                      name="secret"
                      value={secretAnswer}
                      onChange={(e) => setSecretAnswer(e.target.value)}
                      placeholder="Please enter favourite cosmetic brand"
                      className="beauty-input"
                    />
                  </div>
                </div>

                <div className="modal-button-group">
                  <button onClick={handleForgotPassword}>Verify</button>
                  <button onClick={() => {
                    setShowForgotPassword(false);
                    setResetAllowed(false);
                    setForgotEmail('');
                    setSecretAnswer('');
                    setForgotError('');
                  }}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <p>Set your new password</p>
                {forgotError && <div className="error-message">{forgotError}</div>}
                <input
                  type="password"
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="forgot-input"
                />
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="forgot-input"
                />
                <div className="modal-button-group">
                  <button onClick={handleResetPassword}>Reset Password</button>
                  <button onClick={() => {
                    setShowForgotPassword(false);
                    setResetAllowed(false);
                    setForgotEmail('');
                    setSecretAnswer('');
                    setNewPassword('');
                    setConfirmNewPassword('');
                    setForgotError('');
                  }}>Cancel</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginForm;
