import React from 'react';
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
  return (
    <div className="carousel w-full h-[80vh] relative">
      {banners.map((banner, idx) => (
        <div key={idx} id={`slide${idx + 1}`} className="carousel-item relative w-full">
          <div className="relative w-full h-[80vh]">
            <img
              src={banner.image}
              alt={banner.headline}
              className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-overlay"></div>

            {/* Centered Content */}
            <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-white px-4 z-10">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center">
                {banner.headline}
              </h1>
              <p className="mb-8 text-sm md:text-base text-center max-w-xl">
                Save Time, Energy And Money – Find And Book Your New Home 100% Online.
              </p>

              <div className="flex flex-col md:flex-row bg-white rounded-full p-2 w-full max-w-2xl mx-auto shadow-md">
                <input
                  type="text"
                  placeholder="Search for area, city name"
                  className="flex-1 px-4 py-2 rounded-full outline-none text-gray-700"
                />
                <button className="flex items-center gap-2 px-4 py-2 text-gray-600">
                  <FaMapMarkerAlt />
                  Locate me
                </button>
                <button className="bg-orange-500 text-white px-6 py-2 rounded-full flex items-center gap-2 hover:bg-orange-600">
                  <FaSearch />
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Carousel Navigation */}
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-20">
            <a
              href={`#slide${idx === 0 ? banners.length : idx}`}
              className="btn btn-circle bg-white bg-opacity-30 hover:bg-opacity-60 border-none text-black"
            >
              ❮
            </a>
            <a
              href={`#slide${idx === banners.length - 1 ? 1 : idx + 2}`}
              className="btn btn-circle bg-white bg-opacity-30 hover:bg-opacity-60 border-none text-black"
            >
              ❯
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Banner;
