import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="pt-10 pb-6 mt-10 text-gray-300 bg-gray-900">
      <div className="max-w-6xl px-4 mx-auto text-center">

        {/* Nav Links */}
        <div className="flex flex-wrap justify-center mb-6 text-sm font-medium gap-x-6 gap-y-3">
          <a href="#" className="hover:text-white">Home</a>
          <a href="#" className="hover:text-white">About Us</a>
          <a href="#" className="hover:text-white">Contact Us</a>
          <a href="#" className="hover:text-white">Policy</a>
          <a href="#" className="hover:text-white">Pages</a>
        </div>

        {/* Logo + Name */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <img src={logo} alt="Room Logo" className="w-6 h-6" />
          <h1 className="text-2xl font-semibold text-white">Room</h1>
        </div>

        {/* Tagline */}
        <p className="mb-4 text-sm text-gray-400">Find Your Best Mate</p>

        {/* Social Icons */}
        <div className="flex flex-wrap justify-center gap-4 mb-6 text-xl">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-blue-500"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-pink-500"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-sky-500"
            aria-label="Twitter"
          >
            <FaTwitter />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-red-500"
            aria-label="YouTube"
          >
            <FaYoutube />
          </a>
        </div>

        <hr className="my-6 border-gray-700" />

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          © 2022 Room. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
