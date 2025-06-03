import React from 'react';

const Contact = () => {
  return (
    <div className="px-4 py-12 bg-gray-50 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="mb-6 text-4xl font-bold text-center text-purple-700">Contact Us</h2>
        <p className="mb-10 text-center text-gray-600">
          Have questions, suggestions, or just want to say hello? We’d love to hear from you.
        </p>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Contact Info */}
          <div className="p-6 pt-20 text-left bg-white shadow-md rounded-xl">
            <h3 className="mb-4 text-2xl font-semibold text-purple-600">Get in Touch</h3>
            <p className="mb-2 text-gray-700 ">
              📍 <strong>Address:</strong> 123 SkillPort Avenue, Tech City, Country
            </p>
            <p className="mb-2 text-gray-700">
              📞 <strong>Phone:</strong> +123-456-7890
            </p>
            <p className="mb-4 text-gray-700">
              📧 <strong>Email:</strong> support@skillport.com
            </p>
            <p className="text-gray-600">
              We are available Monday to Friday, 9:00 AM to 6:00 PM. We'll do our best to respond within 24 hours!
            </p>
          </div>

          {/* Contact Form */}
          <form className="p-6 space-y-4 bg-white shadow-md rounded-xl">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Your Name</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Your Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-6 py-2 text-white transition bg-purple-700 rounded-md hover:bg-purple-800"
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
