import React, { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto w-[80%] max-w-7xl mt-4">
        <nav className="flex items-center justify-between px-6 py-4 text-black bg-white shadow-md rounded-xl">
          {/* Logo */}
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Room Logo" className="w-6 h-6" />
              <span className="text-xl font-semibold">Room</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <ul className="items-center hidden gap-6 text-sm font-medium md:flex">
            <li className="relative font-semibold cursor-pointer">
              Home
              <div className="absolute left-0 right-0 h-0.5 bg-green-500 rounded mt-1" />
            </li>
            <li className="cursor-pointer hover:text-green-600">About Us</li>
            <li className="cursor-pointer hover:text-green-600">Contact Us</li>
            <li className="cursor-pointer hover:text-green-600">Policy</li>
            <li className="cursor-pointer hover:text-green-600">Pages</li>
          </ul>

          {/* Right Buttons */}
          <div className="items-center hidden gap-4 md:flex">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 text-white bg-gray-700 rounded-full hover:bg-gray-800"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700">
              + Add Listing
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-full hover:bg-orange-600">
              Log In
            </button>
          </div>

          {/* Hamburger Menu */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-black">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="p-4 mt-2 space-y-4 text-black bg-white shadow-md rounded-xl md:hidden">
            <ul className="space-y-2 text-sm font-medium">
              <li className="font-semibold">Home</li>
              <li className="hover:text-green-600">About Us</li>
              <li className="hover:text-green-600">Contact Us</li>
              <li className="hover:text-green-600">Policy</li>
              <li className="hover:text-green-600">Pages</li>
            </ul>

            <div className="flex flex-col gap-2 mt-4">
              <button
                onClick={toggleTheme}
                className="self-start p-2 text-white transition bg-gray-700 rounded-full hover:bg-gray-800"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              <button className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700">
                + Add Listing
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-full hover:bg-orange-600">
                Log In
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
