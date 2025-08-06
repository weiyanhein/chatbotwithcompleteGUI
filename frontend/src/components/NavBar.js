import React, { useState, useEffect, useRef, useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faSearch, faUser, faSignOutAlt, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { ThemeContext } from './ThemeContext';
import { useLocation, useNavigate } from 'react-router-dom';
import BeautyForm from './BeautyForm';
import { useFooter } from './FooterContext';
import './NavBar.css';

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchExpanded, setIsSearchExpanded] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const [showUserForm, setShowUserForm] = useState(false);
    const [userData, setUserData] = useState(null);

    const searchRef = useRef(null);
    const userDropdownRef = useRef(null);
    const { darkMode, toggleTheme } = useContext(ThemeContext);
    const location = useLocation();
    const navigate = useNavigate();
    const { setActiveFooterSection } = useFooter();

    const navLinks = [
        { name: 'Home', path: '/', section: null },
        { name: 'Products', path: '/products', section: null },
        { name: 'Services', path: '/services', section: 'services' },
        { name: 'About', path: '/about', section: 'about' },
        { name: 'Contact', path: '/contact', section: 'contact' }
    ];

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    }, [darkMode]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchExpanded(false);
            }
            if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
                setShowUserDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            alert(`Searching for: ${searchQuery}`);
            setSearchQuery('');
        }
    };

    const toggleSearch = () => {
        setIsSearchExpanded(!isSearchExpanded);
    };

    const handleFormSubmit = (formData) => {
        setUserData(formData);
        localStorage.setItem('userData', JSON.stringify(formData));
        setShowUserForm(false);
    };

    useEffect(() => {
        const savedUserData = localStorage.getItem('userData');
        if (savedUserData) {
            setUserData(JSON.parse(savedUserData));
        }
    }, []);

    const handleLogout = () => {
        setUserData(null);
        localStorage.removeItem('userData');
        setShowUserDropdown(false);
    };

    const handleNavClick = (path, section) => {
        navigate(path);
        if (section) {
            setActiveFooterSection(section);
            setTimeout(() => {
                const footer = document.querySelector('.main-footer');
                footer?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            setActiveFooterSection(null);
        }
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <div className="nav-left">
                    <button
                        className="hamburger"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Menu"
                    >
                        <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
                    </button>
                    <a href="/" className="brand">AI Beauty</a>

                    <div className="desktop-links">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                className="nav-link"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(link.path, link.section);
                                }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="nav-right">
                    <button
                        className="theme-toggle desktop"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
                    >
                        <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
                    </button>

                    <div className={`search-container ${isSearchExpanded ? 'expanded' : ''}`} ref={searchRef}>
                        <form className="search-form" onSubmit={handleSearch}>
                            <button
                                type="button"
                                className="search-toggle"
                                onClick={toggleSearch}
                                aria-label="Search"
                            >
                                <FontAwesomeIcon icon={faSearch} />
                            </button>
                            <input
                                type="text"
                                placeholder="Search Beauty..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                                autoComplete="off"
                            />
                        </form>
                    </div>

                    <div className="action-icons">
                        <div className="user-dropdown-container" ref={userDropdownRef}>
                            <button
                                className="icon-link user-icon"
                                onClick={() => userData ? setShowUserDropdown(!showUserDropdown) : setShowUserForm(true)}
                                aria-label={userData ? "User account" : "Sign in"}
                            >
                                <FontAwesomeIcon icon={faUser} />
                                {!userData && <span className="sign-in-tooltip">Sign In</span>}
                            </button>

                            {showUserDropdown && userData && (
                                <div className={`user-dropdown ${darkMode ? 'dark' : ''}`}>
                                    <div className="user-dropdown-header">
                                        <div className="user-avatar-placeholder">
                                            <FontAwesomeIcon icon={faUser} />
                                        </div>
                                        <div className="user-info">
                                            <div className="user-name">{userData.name}</div>
                                            <div className="user-email">{userData.email}</div>
                                            <div className="user-detail">Age: {userData.age}</div>
                                            <div className="user-detail">Skin: {userData.skinType}</div>
                                        </div>
                                    </div>
                                    <div className="user-dropdown-menu">
                                        <button
                                            className="dropdown-item logout-button"
                                            onClick={handleLogout}
                                        >
                                            <FontAwesomeIcon icon={faSignOutAlt} />
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {showUserForm && (
                <BeautyForm
                    onFormSubmit={handleFormSubmit}
                    onClose={() => setShowUserForm(false)}
                />
            )}

            <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
                <div className="mobile-menu-content">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.path}
                            className="mobile-link"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button
                        className="theme-toggle mobile"
                        onClick={() => {
                            toggleTheme();
                            setIsMenuOpen(false);
                        }}
                    >
                        <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;

// import React, { useState, useEffect, useRef, useContext } from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faBars, faTimes, faUser, faSignOutAlt, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
// import { ThemeContext } from './ThemeContext';
// import { useLocation, useNavigate } from 'react-router-dom';
// import BeautyForm from './BeautyForm';
// import { useFooter } from './FooterContext';
// import './NavBar.css';

// const NavBar = () => {
//     const [isMenuOpen, setIsMenuOpen] = useState(false);
//     const [scrolled, setScrolled] = useState(false);
//     const [showUserDropdown, setShowUserDropdown] = useState(false);
//     const [showUserForm, setShowUserForm] = useState(false);
//     const [userData, setUserData] = useState(null);
//     const [showLoginForm, setShowLoginForm] = useState(false); // For Get Started button

//     const userDropdownRef = useRef(null);
//     const { darkMode, toggleTheme } = useContext(ThemeContext);
//     const location = useLocation();
//     const navigate = useNavigate();
//     const { setActiveFooterSection } = useFooter();

//     const navLinks = [
//         { name: 'Home', path: '/', section: null },
//         { name: 'Products', path: '/products', section: null },
//         { name: 'Services', path: '/services', section: 'services' },
//         { name: 'About', path: '/about', section: 'about' },
//         { name: 'Contact', path: '/contact', section: 'contact' }
//     ];

//     useEffect(() => {
//         setIsMenuOpen(false);
//     }, [location.pathname]);

//     useEffect(() => {
//         document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
//     }, [darkMode]);

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
//                 setShowUserDropdown(false);
//             }
//         };

//         document.addEventListener('mousedown', handleClickOutside);
//         return () => {
//             document.removeEventListener('mousedown', handleClickOutside);
//         };
//     }, []);

//     useEffect(() => {
//         const handleScroll = () => {
//             setScrolled(window.scrollY > 10);
//         };

//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     const handleFormSubmit = (formData) => {
//         setUserData(formData);
//         localStorage.setItem('userData', JSON.stringify(formData));
//         setShowUserForm(false);
//     };

//     useEffect(() => {
//         const savedUserData = localStorage.getItem('userData');
//         if (savedUserData) {
//             setUserData(JSON.parse(savedUserData));
//         }
//     }, []);

//     const handleLogout = () => {
//         setUserData(null);
//         localStorage.removeItem('userData');
//         setShowUserDropdown(false);
//     };

//     const handleNavClick = (path, section) => {
//         navigate(path);
//         if (section) {
//             setActiveFooterSection(section);
//             setTimeout(() => {
//                 const footer = document.querySelector('.main-footer');
//                 footer?.scrollIntoView({ behavior: 'smooth' });
//             }, 100);
//         } else {
//             setActiveFooterSection(null);
//         }
//     };

//     return (
//         <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
//             <div className="nav-container">
//                 <div className="nav-left">
//                     <button
//                         className="hamburger"
//                         onClick={() => setIsMenuOpen(!isMenuOpen)}
//                         aria-label="Menu"
//                     >
//                         <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
//                     </button>
//                     <a href="/" className="brand">AI Beauty</a>

//                     <div className="desktop-links">
//                         {navLinks.map((link) => (
//                             <a
//                                 key={link.name}
//                                 href={link.path}
//                                 className="nav-link"
//                                 onClick={(e) => {
//                                     e.preventDefault();
//                                     handleNavClick(link.path, link.section);
//                                 }}
//                             >
//                                 {link.name}
//                             </a>
//                         ))}
//                     </div>
//                 </div>

//                 <div className="nav-right">
//                     <button
//                         className="theme-toggle desktop"
//                         onClick={toggleTheme}
//                         aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
//                     >
//                         <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
//                     </button>

//                     {/* 👇👇 Get Started Button */}
//                     <button
//                         className="nav_bar_btn"
//                         onClick={() => setShowLoginForm(true)}
//                     >
//                         Get Started
//                     </button>

//                     <div className="action-icons">
//                         <div className="user-dropdown-container" ref={userDropdownRef}>
//                             <button
//                                 className="icon-link user-icon"
//                                 onClick={() => userData ? setShowUserDropdown(!showUserDropdown) : setShowUserForm(true)}
//                                 aria-label={userData ? "User account" : "Sign in"}
//                             >
//                                 <FontAwesomeIcon icon={faUser} />
//                                 {!userData && <span className="sign-in-tooltip">Sign In</span>}
//                             </button>

//                             {showUserDropdown && userData && (
//                                 <div className={`user-dropdown ${darkMode ? 'dark' : ''}`}>
//                                     <div className="user-dropdown-header">
//                                         <div className="user-avatar-placeholder">
//                                             <FontAwesomeIcon icon={faUser} />
//                                         </div>
//                                         <div className="user-info">
//                                             <div className="user-name">{userData.name}</div>
//                                             <div className="user-email">{userData.email}</div>
//                                             <div className="user-detail">Age: {userData.age}</div>
//                                             <div className="user-detail">Skin: {userData.skinType}</div>
//                                         </div>
//                                     </div>
//                                     <div className="user-dropdown-menu">
//                                         <button
//                                             className="dropdown-item logout-button"
//                                             onClick={handleLogout}
//                                         >
//                                             <FontAwesomeIcon icon={faSignOutAlt} />
//                                             Logout
//                                         </button>
//                                     </div>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {showUserForm && (
//                 <BeautyForm
//                     onFormSubmit={handleFormSubmit}
//                     onClose={() => setShowUserForm(false)}
//                 />
//             )}

//             {showLoginForm && (
//                 <BeautyForm
//                     onFormSubmit={handleFormSubmit}
//                     onClose={() => setShowLoginForm(false)}
//                 />
//             )}

//             <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
//                 <div className="mobile-menu-content">
//                     {navLinks.map((link) => (
//                         <a
//                             key={link.name}
//                             href={link.path}
//                             className="mobile-link"
//                             onClick={() => setIsMenuOpen(false)}
//                         >
//                             {link.name}
//                         </a>
//                     ))}
//                     <button
//                         className="theme-toggle mobile"
//                         onClick={() => {
//                             toggleTheme();
//                             setIsMenuOpen(false);
//                         }}
//                     >
//                         <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
//                     </button>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default NavBar;
