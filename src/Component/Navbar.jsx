import React, { useEffect, useState, useContext } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import logo from '../assets/logo.png';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Provider/Provider';
import { auth } from '../Firebase/Firebase.config';
import { signOut } from 'firebase/auth';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const navLinkClass = ({ isActive }) =>
    `cursor-pointer hover:text-green-600 ${
      isActive ? 'text-green-600 font-semibold' : ''
    }`;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate('/');
      setMenuOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const renderUserAvatar = () => {
    if (user?.photoURL) {
      return (
        <img
          src={user.photoURL}
          alt="User profile"
          className="object-cover w-8 h-8 border rounded-full"
        />
      );
    } else {
      const fallback = user?.displayName?.[0] || user?.email?.[0] || '?';
      return (
        <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-white bg-gray-300 rounded-full">
          {fallback.toUpperCase()}
        </div>
      );
    }
  };

  return (
    <div className="sticky top-0 left-0 z-50 w-full">
      <div className="mx-auto w-[80%] max-w-7xl mt-4">
        <nav
          className={`flex items-center justify-between px-6 py-4 shadow-md rounded-xl
            ${theme === 'dark' ? 'text-white bg-gray-900' : 'text-black bg-white'}`}
        >
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Room Logo" className="w-6 h-6" />
              <span className="text-xl font-bold text-orange-800">Next <span className='text-xl font-semibold text-green-600'>Me</span></span>
            </div>
          </div>

          <ul className="items-center hidden gap-6 text-lg font-medium md:flex">
            <li>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={navLinkClass}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={navLinkClass}>
                Contact Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/roommate-list" className={navLinkClass}>
                My Listening
              </NavLink>
            </li>
             <li>
              <NavLink to="/allpost" className={navLinkClass}>
               All Post
              </NavLink>
            </li>
          </ul>

          <div className="items-center hidden gap-4 md:flex">
            <button
              onClick={toggleTheme}
              className="p-2 text-white bg-gray-700 rounded-full hover:bg-gray-800"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <NavLink to="/addPage">
              <button className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700">
                + Add Listing
              </button>
            </NavLink>

            {user ? (
              <div className="flex items-center gap-3">
                {renderUserAvatar()}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-full hover:bg-orange-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink to="/login">
                <button className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-full hover:bg-orange-600">
                  Log In
                </button>
              </NavLink>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={theme === 'dark' ? 'text-white' : 'text-black'}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            className={`p-4 mt-2 space-y-4 shadow-md rounded-xl md:hidden
              ${theme === 'dark' ? 'text-white bg-gray-900' : 'text-black bg-white'}`}
          >
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <NavLink
                  to="/"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Contact Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/policy"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Policy
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/pages"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Pages
                </NavLink>
              </li>
            </ul>

            <div className="flex flex-col gap-2 mt-4">
              <button
                onClick={toggleTheme}
                className="self-start p-2 text-white transition bg-gray-700 rounded-full hover:bg-gray-800"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              <NavLink to="/addPage" onClick={() => setMenuOpen(false)}>
                <button className="w-full px-4 py-2 text-sm font-medium text-left text-white bg-green-600 rounded-full hover:bg-green-700">
                  + Add Listing
                </button>
              </NavLink>

              {user ? (
                <div className="flex items-center gap-3">
                  {renderUserAvatar()}
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 text-sm font-medium text-left text-white bg-orange-500 rounded-full hover:bg-orange-600"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <NavLink to="/login" onClick={() => setMenuOpen(false)}>
                  <button className="w-full px-4 py-2 text-sm font-medium text-left text-white bg-orange-500 rounded-full hover:bg-orange-600">
                    Log In
                  </button>
                </NavLink>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
