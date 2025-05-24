import React, { useEffect, useState } from "react";
import axios from "axios";

const AllListings = () => {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/listings")
      .then((res) => {
        if (res.data.success) {
          setListings(res.data.data);
        } else {
          console.error("Failed to fetch listings");
        }
      })
      .catch((err) => {
        console.error("Error fetching listings:", err);
      });
  }, []);

  return (
    <div className="max-w-6xl p-4 mx-auto mt-28">
      <h2 className="mb-6 text-3xl font-bold text-center text-orange-600">Available Roommate Listings</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <div key={listing._id} className="p-4 bg-white border rounded shadow-sm">
            {listing.photoUrl && (
              <img src={listing.photoUrl} alt="Listing" className="object-cover w-full h-48 mb-4 rounded" />
            )}
            <h3 className="mb-1 text-xl font-semibold text-gray-800">{listing.username}</h3>
            <p className="text-sm text-gray-600"><strong>Availability:</strong> {listing.availability}</p>
            <p className="mt-2 text-sm text-gray-700">{listing.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllListings;
