import React, { useEffect, useState } from 'react';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';
import slide1 from '../assets/slide1.jpg';
import slide2 from '../assets/slide2.jpg';
import slide3 from '../assets/slide3.jpg';

const banners = [
  { image: slide1, headline: 'The Perfect Room For You' },
  { image: slide2, headline: 'Find Your New Home Easily' },
  { image: slide3, headline: 'Affordable and Comfortable' },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((current - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % banners.length);
  };

  return (
    <div className="relative w-full mx-auto  min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] overflow-hidden">
      {banners.map((banner, idx) => (
        <div
          key={idx}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out
            ${current === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <img
            src={banner.image}
            alt={banner.headline}
            className="object-cover w-full h-full"
            style={{ maxHeight: '100vh', minHeight: '60vh' }}
          />

          <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

          <div className="absolute top-0 left-0 z-20 flex flex-col items-center justify-center w-full h-full px-6 text-white sm:px-12">
            <h1 className="mb-4 text-2xl font-bold leading-tight text-center sm:text-3xl md:text-6xl">
              {banner.headline}
            </h1>
            <p className="max-w-xl px-2 mb-8 text-xs text-center sm:text-sm md:text-base sm:px-0">
              Save Time, Energy And Money – Find And Book Your New Home 100% Online.
            </p>

            {/* Search Bar: Hidden on small screens */}
            <div className="flex-col hidden w-full max-w-2xl p-2 mx-auto space-y-2 bg-white rounded-full shadow-md sm:flex sm:space-y-0 sm:flex-row">
              <input
                type="text"
                placeholder="Search for area, city name"
                className="flex-1 px-4 py-2 text-gray-700 rounded-full outline-none"
              />
              <button className="flex items-center justify-center gap-2 px-4 py-2 text-gray-600 transition rounded-full whitespace-nowrap hover:bg-gray-100">
                <FaMapMarkerAlt />
                Locate me
              </button>
              <button className="flex items-center justify-center gap-2 px-6 py-2 text-white transition bg-orange-500 rounded-full hover:bg-orange-600 whitespace-nowrap">
                <FaSearch />
                Search
              </button>
            </div>
          </div>

          {/* Slide Navigation Buttons */}
          <div className="absolute z-30 flex items-center justify-between w-full px-4 transform -translate-y-1/2 sm:px-6 top-1/2">
            <button
              onClick={prevSlide}
              className="flex items-center justify-center w-8 h-8 text-black bg-white rounded-full bg-opacity-30 hover:bg-opacity-60 sm:w-10 sm:h-10"
              aria-label="Previous Slide"
            >
              ❮
            </button>
            <button
              onClick={nextSlide}
              className="flex items-center justify-center w-8 h-8 text-black bg-white rounded-full bg-opacity-30 hover:bg-opacity-60 sm:w-10 sm:h-10"
              aria-label="Next Slide"
            >
              ❯
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Banner;
