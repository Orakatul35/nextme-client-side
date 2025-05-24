import React, { useEffect, useState } from 'react';

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);  // Optional: show loading state
  const [error, setError] = useState(null);

  useEffect(() => {
    // ✅ Make sure your Express server is running on port 3000
    fetch('http://localhost:3000/listings')
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(data => {
        if (data.success) {
          console.log("📦 Fetched Listings:", data.data);
          setListings(data.data);
        } else {
          throw new Error(data.message || "Fetch failed");
        }
      })
      .catch(err => {
        console.error("❌ Error fetching listings:", err.message);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl p-6 mx-auto">
      <h1 className="mb-4 text-2xl font-bold">🏠 Roommate Listings</h1>

      {loading && <p>Loading listings...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}

      {!loading && listings.length === 0 && !error && (
        <p>No listings found.</p>
      )}

      <ul className="space-y-4">
        {listings.map((listing, idx) => (
          <li key={idx} className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold">{listing.title}</h2>
            <p><strong>Location:</strong> {listing.location}</p>
            <p><strong>Rent:</strong> ${listing.rent}</p>
            <p><strong>Contact:</strong> {listing.contactInfo}</p>
            {listing.photoUrl && (
              <img src={listing.photoUrl} alt={listing.title} className="w-40 mt-2 rounded" />
            )}
            <p className="mt-2 text-sm text-gray-600">{listing.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Listings;
