import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ListingDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);

  useEffect(() => {
    const stateListing = location.state;
    if (stateListing) {
      setListing(stateListing);
      localStorage.setItem("selectedListing", JSON.stringify(stateListing));
    } else {
      const savedListing = localStorage.getItem("selectedListing");
      if (savedListing) {
        setListing(JSON.parse(savedListing));
      }
    }
  }, [location.state]);

  const quoteStyle = {
    color: '#f97316', // Tailwind orange-500
    fontWeight: 'bold',
  };

  if (!listing) {
    return (
      <div className="mt-10 text-center">
        <p className="text-lg text-red-600">No listing data provided.</p>
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2 mt-4 text-lg text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          Back to Listings
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl px-6 py-10 mx-auto mt-10 transition-transform duration-300 transform bg-blue-50 hover:shadow-2xl rounded-2xl hover:-translate-y-1">
      
      {/* Profile Image */}
      <div className="flex justify-center mb-6">
        <img
          src={listing.photoUrl || '/placeholder.jpg'}
          alt={listing.title || 'Profile'}
          className="object-cover border-4 border-blue-500 rounded-full shadow-md w-58 h-58"
          onError={(e) => {
            e.target.src = '/placeholder.jpg';
            e.target.onerror = null;
          }}
        />
      </div>

      {/* Title */}
      {listing.title && (
        <h1 className="mb-2 text-3xl font-bold text-center text-gray-900">
          {listing.title}
        </h1>
      )}

      {/* Username */}
      {listing.username && (
        <p className="mb-4 text-lg text-center text-gray-700">
          Posted by: {listing.username}
        </p>
      )}

      {/* Tags */}
      <div className="flex justify-center gap-3 mb-6">
        <span className="px-4 py-1 text-sm font-medium text-white bg-green-500 rounded-full">New</span>
        <span className="px-4 py-1 text-sm font-medium text-white bg-blue-500 rounded-full">Available</span>
      </div>

      {/* Rent / Location / Contact Info */}
      <div className="grid gap-4 mb-6 sm:grid-cols-2">
        {listing.rent && (
          <div className="px-4 py-3 bg-white rounded shadow">
            <span className="text-lg font-semibold text-gray-700">💰 Rent:</span> {listing.rent} TK/month
          </div>
        )}
        {listing.location && (
          <div className="px-4 py-3 bg-white rounded shadow">
            <span className="text-lg font-semibold text-gray-700">📍 Location:</span> {listing.location}
          </div>
        )}
        {listing.contactInfo && (
          <div className="px-4 py-3 bg-white rounded shadow sm:col-span-2">
            <span className="text-lg font-semibold text-gray-700">📞 Contact:</span> {listing.contactInfo}
          </div>
        )}
      </div>
      {listing.description && (
        <div>
          <h2 className="flex items-center mb-3 text-2xl font-semibold text-blue-600">
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            Description
          </h2>
          <p className="text-lg leading-relaxed text-gray-800 whitespace-pre-wrap">
            <span style={quoteStyle}>❝</span>{' '}
            {listing.description}{' '}
            <span style={quoteStyle}>❞</span>
          </p>
        </div>
      )}

      {/* Back Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          ⬅ Back to Listings
        </button>
      </div>
    </div>
  );
};

export default ListingDetails;
