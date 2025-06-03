import React from 'react';
import aboutBg from '../assets/slide1.jpg'
const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gray-100 md:flex-row">
      {/* Left Side - Image */}
      <div className="w-full mb-8 md:w-1/2 md:mb-0">
        <img
          src= {aboutBg}
          alt="Roommates"
          className="object-cover w-full h-auto shadow-lg rounded-2xl"
        />
      </div>

      {/* Right Side - Text Content */}
      <div className="w-full text-center md:w-1/2 md:pl-12 md:text-left">
        <h2 className="mb-4 text-4xl font-bold text-gray-800">About Next Me</h2>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Next Me is your trusted roommate finder platform designed to make shared living easy, transparent, and hassle-free.
          Whether you're looking to find the perfect roommate or list your space, we bring verified users together with simple tools and secure communication.
        </p>
        <p className="text-lg leading-relaxed text-gray-600">
          Our mission is to help people connect based on lifestyle, budget, and location preferences. With a growing community and user-friendly interface, finding your next roommate has never been easier.
        </p>
      </div>
    </div>
  );
};

export default About;
