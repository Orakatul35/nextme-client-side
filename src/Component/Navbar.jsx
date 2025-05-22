import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="absolute top-0 left-0 w-full z-50">
      <div className="mx-auto w-[80%] max-w-7xl mt-4">
        <nav
          className={`
            bg-white/10 dark:bg-gray-900/30 backdrop-blur-md
            text-white
            px-6 py-4
            flex items-center justify-between
            rounded-xl transition-colors duration-300
          `}
        >
          {/* Left: Logo & Navigation */}
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Room Logo" className="w-6 h-6" />
              <span className="text-xl font-semibold">Room</span>
            </div>

            <ul className="flex items-center gap-6 font-medium text-sm">
              <li className="relative font-semibold">
                Home
                <div className="absolute left-0 right-0 h-0.5 bg-green-400 rounded mt-1" />
              </li>
              <li className="hover:text-green-300 cursor-pointer">About Us</li>
              <li className="hover:text-green-300 cursor-pointer">Contact Us</li>
              <li className="hover:text-green-300 cursor-pointer">Policy</li>
              <li className="hover:text-green-300 cursor-pointer">Pages</li>
            </ul>
          </div>

          {/* Right: Theme & Buttons */}
          <div className="flex gap-4 items-center">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-700">
              + Add Listing
            </button>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-orange-600">
              Log In
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
