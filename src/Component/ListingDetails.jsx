import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ListingDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);

  // Try to load from location.state or localStorage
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

  if (!listing) {
    return (
      <div className="mt-10 text-center">
        <p className="text-red-600">No listing data provided.</p>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 mt-4 text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          Back to Listings
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl p-6 mx-auto mt-10 bg-white shadow-md rounded-xl">
      {/* Full Image Display */}
      {listing.photoUrl ? (
        <div className="mb-6 overflow-hidden border-2 border-blue-500 rounded-full h-50 w-50 items-center">
          <img
            src={listing.photoUrl}
            alt={listing.title}
            className="w-full max-h-[500px] object-contain bg-gray-50"
            onError={(e) => {
              e.target.src = '/placeholder.jpg';
              e.target.onerror = null;
            }}
          />
        </div>
      ) : (
        <div className="flex items-center justify-center w-full h-64 mb-6 text-gray-400 bg-gray-100 rounded-lg">
          No Image Available
        </div>
      )}

      {/* Details Content */}
      <h1 className="mb-1 text-2xl font-bold text-gray-800">{listing.title}</h1>
      <p className="mb-2 text-sm font-medium text-blue-500">👤 Posted by: {listing.username || "Anonymous"}</p>

      <p className="mb-2 text-gray-600">
        <strong>📍 Location:</strong> {listing.location}
      </p>
      <p className="mb-2 text-gray-600">
        <strong>💰 Rent:</strong> ${listing.rent}
      </p>
      <p className="mb-2 text-gray-600">
        <strong>📞 Contact:</strong> {listing.contactInfo}
      </p>
      <p className="mt-4 text-gray-700">{listing.description}</p>

      <button
        onClick={() => navigate('/')}
        className="px-4 py-2 mt-6 text-gray-800 bg-gray-200 rounded hover:bg-gray-300"
      >
        ⬅ Back to Listings
      </button>
    </div>
  );
};

export default ListingDetails;
