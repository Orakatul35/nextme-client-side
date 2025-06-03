import React from 'react';

const Contact = () => {
  return (
    <div className="px-4 py-16 bg-gray-100 md:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="mb-4 text-4xl font-extrabold text-center text-purple-700">Contact Us</h2>
        <p className="mb-12 text-lg text-center text-gray-600">
          Have questions, suggestions, or just want to say hello? We’d love to hear from you.
        </p>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Contact Info */}
          <div className="p-8 bg-white shadow-lg rounded-2xl">
            <h3 className="mb-6 text-2xl font-semibold text-purple-600">Get in Touch</h3>
            <ul className="space-y-4 text-gray-700">
              <li>
                📍 <strong>Address:</strong> 123 SkillPort Avenue, Tech City, Country
              </li>
              <li>
                📞 <strong>Phone:</strong> +123-456-7890
              </li>
              <li>
                📧 <strong>Email:</strong>{' '}
                <a href="mailto:nextme12@gmail.com" className="text-purple-600 hover:underline">
                  nextme12@gmail.com
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm text-gray-600">
              We are available Monday to Friday, 9:00 AM to 6:00 PM. We’ll do our best to respond within 24 hours!
            </p>
          </div>

          {/* Contact Form */}
          <form className="p-8 space-y-6 bg-white shadow-lg rounded-2xl">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Your Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 transition border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Your Email</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 transition border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows="5"
                required
                className="w-full px-4 py-3 transition border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 text-lg font-medium text-white transition duration-200 bg-purple-700 rounded-lg hover:bg-purple-800"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
