import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3); // Show 3 initially
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await fetch('http://localhost:3000/listings');
        if (!res.ok) throw new Error("Failed to fetch listings");
        const data = await res.json();

        if (data.success && Array.isArray(data.data)) {
          setListings(data.data);
        } else {
          throw new Error(data.message || "Invalid data format received");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  const handleViewDetails = (listing) => {
    navigate('/details', { state: listing });
  };

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const quoteStyle = {
    color: '#f97316', // Tailwind orange-500 hex color
    fontWeight: 'bold',
  };

  return (
    <div className="max-w-6xl px-4 py-8 mx-auto">
      <h1 className="flex justify-center mt-20 mb-8 text-3xl font-bold text-gray-800">
        🏠 Roommate Listings
      </h1>

      {loading && <p>Loading listings...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && listings.length === 0 && <p>No listings found.</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.slice(0, visibleCount).map((listing, idx) => (
          <div
            key={listing._id || idx}
            className="p-5 transition-shadow duration-300 border border-blue-100 shadow-md bg-blue-50 rounded-xl hover:shadow-lg"
          >
            {listing.photoUrl ? (
              <img
                src={listing.photoUrl}
                alt={listing.title || "Listing Image"}
                className="object-cover w-full h-48 mb-4 rounded-lg"
                onError={(e) => {
                  e.target.src = '/placeholder.jpg';
                  e.target.onerror = null;
                }}
              />
            ) : (
              <div className="flex items-center justify-center w-full h-48 mb-4 text-gray-400 bg-gray-100 rounded-lg">
                No Image Available
              </div>
            )}

            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-gray-800">
                {listing.username || "Anonymous"}
              </h2>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-xs font-semibold text-white bg-red-500 rounded-full">New</span>
                <span className="px-2 py-0.5 text-xs font-semibold text-white bg-red-500 rounded-full">
                  {listing.rent ?? "N/A"} TK
                </span>
              </div>
            </div>

            <h3 className="mb-1 text-sm font-semibold text-gray-700">
              {listing.title || "Untitled Listing"}
            </h3>

            <p className="mb-2 text-sm text-gray-600 line-clamp-2">
              <span style={quoteStyle}>❝</span>{' '}
              {listing.description || "No description available."}{' '}
              <span style={quoteStyle}>❞</span>
            </p>

            <p className="mb-3 text-xs text-gray-500">
              Roommate looking in:{' '}
              <span className="font-medium text-blue-600">
                {listing.location || "N/A"}
              </span>
            </p>

            <button
              onClick={() => handleViewDetails(listing)}
              className="w-full px-4 py-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded hover:bg-blue-700"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* View More Button */}
      {visibleCount < listings.length && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleViewMore}
            className="px-6 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
};

export default Listings;
