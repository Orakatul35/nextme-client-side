import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../Firebase/Firebase.config';
import { toast } from 'react-toastify';
import { Fade } from 'react-awesome-reveal';

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await fetch('https://roommate-finder-server-five-ashen.vercel.app/listings');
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
    const user = auth.currentUser;
    if (!user) {
      toast.error("Please login to view listing details.");
      navigate("/login");
      return;
    }
    navigate('/details', { state: listing });
  };

  const handleViewMore = () => {
    setVisibleCount(6);
  };

  const handleShowLess = () => {
    setVisibleCount(3);
  };

  const quoteStyle = {
    color: '#f97316',
    fontWeight: 'bold',
  };

  const displayedListings = listings.slice(0, 6).slice(0, visibleCount);

  return (
    <div className="max-w-6xl px-4 py-8 mx-auto">
      <h1 className="flex justify-center mt-20 mb-8 text-3xl font-bold text-gray-800">
        🏠 Roommate Listings
      </h1>

      {loading && <p>Loading listings...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && listings.length === 0 && <p>No listings found.</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayedListings.map((listing, idx) => (
          <Fade key={listing._id || idx} direction="up" duration={850}>
            <div className="p-5 transition-shadow duration-300 border border-blue-100 shadow-md bg-blue-50 rounded-xl hover:shadow-lg">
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
          </Fade>
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-8">
        {visibleCount === 3 && listings.length > 3 && (
          <button
            onClick={handleViewMore}
            className="px-6 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
          >
            View More
          </button>
        )}
        {visibleCount === 6 && (
          <button
            onClick={handleShowLess}
            className="px-6 py-2 text-white bg-gray-500 rounded-lg hover:bg-gray-600"
          >
            Show Less
          </button>
        )}
      </div>
    </div>
  );
};

export default Listings;
