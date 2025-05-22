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
    }, 5000); // change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((current - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % banners.length);
  };

  return (
    <div className="relative w-full h-[80vh] overflow-hidden mt-12">
      {banners.map((banner, idx) => (
        <div
          key={idx}
          className={`
            absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out
            ${current === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}
          `}
        >
          <img
            src={banner.image}
            alt={banner.headline}
            className="object-cover w-full h-full"
          />

          {/* Overlay */}
          <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

          {/* Centered Content */}
          <div className="absolute top-0 left-0 z-20 flex flex-col items-center justify-center w-full h-full px-4 text-white">
            <h1 className="mb-4 text-3xl font-bold text-center md:text-6xl">
              {banner.headline}
            </h1>
            <p className="max-w-xl mb-8 text-sm text-center md:text-base">
              Save Time, Energy And Money – Find And Book Your New Home 100% Online.
            </p>

            <div className="flex flex-col w-full max-w-2xl p-2 mx-auto bg-white rounded-full shadow-md md:flex-row">
              <input
                type="text"
                placeholder="Search for area, city name"
                className="flex-1 px-4 py-2 text-gray-700 rounded-full outline-none"
              />
              <button className="flex items-center gap-2 px-4 py-2 text-gray-600">
                <FaMapMarkerAlt />
                Locate me
              </button>
              <button className="flex items-center gap-2 px-6 py-2 text-white bg-orange-500 rounded-full hover:bg-orange-600">
                <FaSearch />
                Search
              </button>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute z-30 flex items-center justify-between w-full px-6 transform -translate-y-1/2 top-1/2">
            <button
              onClick={prevSlide}
              className="text-black bg-white border-none btn btn-circle bg-opacity-30 hover:bg-opacity-60"
            >
              ❮
            </button>
            <button
              onClick={nextSlide}
              className="text-black bg-white border-none btn btn-circle bg-opacity-30 hover:bg-opacity-60"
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
