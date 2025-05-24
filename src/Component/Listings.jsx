import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Listings = () => {
  const [listings, setListings] = useState([]);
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

  return (
    <div className="max-w-6xl px-4 py-8 mx-auto">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">🏠 Roommate Listings</h1>

      {loading && <p>Loading listings...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && listings.length === 0 && <p>No listings found.</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing, idx) => (
          <div
            key={listing.id || idx}
            className="p-5 transition-shadow duration-300 bg-white border border-gray-100 shadow-md rounded-2xl hover:shadow-lg"
          >
            {listing.photoUrl && (
              <img
                src={listing.photoUrl}
                alt={listing.title}
                className="object-cover w-full h-48 mb-4 rounded-lg"
              />
            )}
            <h2 className="mb-2 text-xl font-semibold text-gray-800">{listing.title}</h2>
            <p className="mb-1 text-sm text-gray-500"><strong>📍 Location:</strong> {listing.location}</p>
            <p className="mb-1 text-sm text-gray-500"><strong>💰 Rent:</strong> ${listing.rent}</p>
            <p className="mb-2 text-sm text-gray-500"><strong>📞 Contact:</strong> {listing.contactInfo}</p>
            <p className="mb-4 text-sm text-gray-600">{listing.description}</p>

            <button
              onClick={() => handleViewDetails(listing)}
              className="px-4 py-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded hover:bg-blue-700"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Listings;
