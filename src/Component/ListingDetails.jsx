import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import Swal from "sweetalert2";
import { FaThumbsUp, FaRegThumbsUp } from "react-icons/fa";

const ListingDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [likeCount, setLikeCount] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const [liked, setLiked] = useState(false);

  const auth = getAuth();

  useEffect(() => {
    const stateListing = location.state;
    if (stateListing) {
      setListing(stateListing);
      localStorage.setItem("selectedListing", JSON.stringify(stateListing));
    } else {
      const savedListing = localStorage.getItem("selectedListing");
      if (savedListing) setListing(JSON.parse(savedListing));
    }
  }, [location.state]);

  const handleLikeToggle = () => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
      Swal.fire({
        icon: "warning",
        title: "Login required",
        text: "Please log in to like listings.",
      });
      return;
    }

    if (listing.email === currentUser.email) {
      Swal.fire({
        icon: "error",
        title: "You can't like your own post!",
      });
      return;
    }

    if (liked) {
      setLikeCount((prev) => Math.max(prev - 1, 0));
      if (likeCount - 1 <= 0) setShowContact(false);
      setLiked(false);
    } else {
      setLikeCount((prev) => prev + 1);
      setShowContact(true);
      setLiked(true);
    }
  };

  if (!listing) {
    return (
      <div className="mt-10 text-center">
        <p className="text-lg text-red-600">No listing data provided.</p>
        <button
          onClick={() => navigate("/")}
          className="px-5 py-2 mt-4 text-lg text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          Back to Listings
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl px-6 py-10 mx-auto mt-10 shadow-lg bg-blue-50 rounded-2xl">
      {likeCount > 0 && (
        <h2 className="mb-6 text-xl font-semibold text-center text-orange-600">
          {likeCount} {likeCount === 1 ? "person is" : "people are"} interested
        </h2>
      )}

      <div className="flex justify-center mb-6">
        <img
          src={listing.photoUrl || "/placeholder.jpg"}
          alt={listing.title || "Profile"}
          className="object-cover border-4 border-blue-500 rounded-full shadow-md w-52 h-52"
          onError={(e) => {
            e.target.src = "/placeholder.jpg";
            e.target.onerror = null;
          }}
        />
      </div>

      {listing.title && (
        <h1 className="mb-2 text-3xl font-bold text-center text-gray-900">
          {listing.title}
        </h1>
      )}

      {listing.username && (
        <p className="mb-4 text-lg text-center text-gray-700">
          Posted by: {listing.username}
        </p>
      )}

      <div className="grid gap-4 mb-6 sm:grid-cols-2">
        {listing.rent && (
          <div className="px-4 py-3 bg-white rounded shadow">
            <span className="text-lg font-semibold text-gray-700">💰 Rent:</span>{" "}
            {listing.rent} TK/month
          </div>
        )}
        {listing.location && (
          <div className="px-4 py-3 bg-white rounded shadow">
            <span className="text-lg font-semibold text-gray-700">📍 Location:</span>{" "}
            {listing.location}
          </div>
        )}
      </div>

      <div className="flex justify-center mt-6">
        <button
          onClick={handleLikeToggle}
          aria-label={liked ? "Unlike listing" : "Like listing"}
          className={`text-4xl transition-colors ${
            liked ? "text-pink-600 hover:text-pink-800" : "text-gray-600 hover:text-gray-800"
          }`}
        >
          {liked ? <FaThumbsUp /> : <FaRegThumbsUp />}
        </button>
      </div>

      {showContact && listing.contactInfo && (
        <div className="px-4 py-3 mt-6 text-lg bg-white rounded shadow">
          <span className="font-semibold text-gray-700">📞 Contact:</span>{" "}
          {listing.contactInfo}
        </div>
      )}

      {listing.description && (
        <div className="mt-8">
          <h2 className="mb-3 text-2xl font-semibold text-blue-600">Description</h2>
          <p className="text-lg text-gray-800 whitespace-pre-wrap">
            ❝ {listing.description} ❞
          </p>
        </div>
      )}

      <div className="flex justify-center mt-10">
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          ⬅ Back to Listings
        </button>
      </div>
    </div>
  );
};

export default ListingDetails;
