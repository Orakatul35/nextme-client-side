import React from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 text-black bg-white border-t border-gray-200 dark:bg-gray-900 dark:text-white dark:border-gray-700">
      <div className="grid gap-10 px-6 py-12 mx-auto max-w-7xl md:grid-cols-3">
        {/* Contact Details */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} /> support@example.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> +1 234 567 890
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> 123 Main Street, City, Country
            </li>
          </ul>
        </div>

        {/* Terms & Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-green-600">Terms & Conditions</a>
            </li>
            <li>
              <a href="#" className="hover:text-green-600">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-green-600">Support</a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook" className="hover:text-blue-600">
              <Facebook size={20} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-sky-500">
              <Twitter size={20} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-pink-500">
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="py-4 text-xs text-center border-t border-gray-200 dark:border-gray-700">
        © {new Date().getFullYear()} Room. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
