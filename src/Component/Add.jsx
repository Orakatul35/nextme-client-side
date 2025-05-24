import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../Firebase/Firebase.config"; // Update path based on your setup

const Add = () => {
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    location: "",
    rent: "",
    roomType: "Single",
    lifestyle: "",
    description: "",
    contactInfo: "",
    availability: "available",
    photoUrl: "",
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login"); 
    }
  }, [user, loading, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let currentPrefs = form.lifestyle ? form.lifestyle.split(",") : [];
      if (checked) {
        currentPrefs.push(value);
      } else {
        currentPrefs = currentPrefs.filter((pref) => pref !== value);
      }
      setForm({ ...form, lifestyle: currentPrefs.join(",") });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = ["title", "location", "rent", "contactInfo"];
    const hasEmptyRequired = requiredFields.some((field) => !form[field]);

    if (hasEmptyRequired) {
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/listings", form);
      if (res.data.success) {
        toast.success("Listing added successfully!");
        setForm({
          title: "",
          location: "",
          rent: "",
          roomType: "Single",
          lifestyle: "",
          description: "",
          contactInfo: "",
          availability: "available",
          photoUrl: "",
        });
      } else {
        toast.error("Failed to add listing. Try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error.");
    }
  };

  if (loading) return <div className="mt-20 text-center">Checking authentication...</div>;

  return (
    <div className="max-w-xl p-6 mx-auto bg-white rounded shadow-md mt-28">
      <h1 className="mb-2 text-3xl font-bold text-center">Create a New Roommate Listing</h1>
      <p className="mb-6 text-center text-gray-600">
        Share details about your room or search for a roommate. Fill in the form below to post your listing.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Title*</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Looking for a roommate in NYC"
            className="w-full px-3 py-2 border border-gray-300 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Location*</label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="City or area"
            className="w-full px-3 py-2 border border-gray-300 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Rent Amount*</label>
          <input
            type="number"
            name="rent"
            value={form.rent}
            onChange={handleChange}
            placeholder="Monthly rent amount"
            className="w-full px-3 py-2 border border-gray-300 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Photo URL</label>
          <input
            type="text"
            name="photoUrl"
            value={form.photoUrl}
            onChange={handleChange}
            placeholder="Paste an image URL"
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        <fieldset className="mb-4">
          <legend className="mb-2 font-semibold">Lifestyle Preferences</legend>
          {["Pets", "Smoking", "Night Owl", "Early Bird"].map((pref) => (
            <label key={pref} className="inline-flex items-center mr-4">
              <input
                type="checkbox"
                name="lifestyle"
                value={pref}
                checked={form.lifestyle.split(",").includes(pref)}
                onChange={handleChange}
                className="mr-1"
              />
              {pref}
            </label>
          ))}
        </fieldset>

        <div>
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="More details about yourself or what you're looking for"
            className="w-full px-3 py-2 border border-gray-300 rounded"
            rows={4}
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Contact Info*</label>
          <input
            type="text"
            name="contactInfo"
            value={form.contactInfo}
            onChange={handleChange}
            placeholder="Email, phone, or other contact"
            className="w-full px-3 py-2 border border-gray-300 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Availability</label>
          <select
            name="availability"
            value={form.availability}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="available">Available</option>
            <option value="not available">Not Available</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-3 text-white transition bg-orange-500 rounded hover:bg-orange-600"
        >
          Add Listing
        </button>
      </form>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default Add;
