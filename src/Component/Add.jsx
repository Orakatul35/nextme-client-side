import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../Firebase/Firebase.config";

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
    creatorName: "",
  });

  useEffect(() => {
    if (!loading && user) {
      setForm((prev) => ({
        ...prev,
        creatorName: user.displayName || "",
        contactInfo: "",
      }));
    }
    if (!loading && !user) {
      toast.error("You have to login first!");
      navigate("/login");
    }
  }, [user, loading, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      let prefs = form.lifestyle ? form.lifestyle.split(",") : [];
      if (checked) {
        prefs.push(value);
      } else {
        prefs = prefs.filter((pref) => pref !== value);
      }
      setForm({ ...form, lifestyle: prefs.join(",") });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const requiredFields = [
      "title",
      "location",
      "rent",
      "contactInfo",
      "description",
      "photoUrl",
      "creatorName",
    ];
    const missing = requiredFields.some((field) => !form[field]);
    if (missing) {
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      const res = await axios.post("https://roommate-finder-server-five-ashen.vercel.app/listings", {
        ...form,
        rent: Number(form.rent),
        username: user?.displayName || user?.email || "Anonymous",
        email: user?.email || "",
      });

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
          creatorName: user?.displayName || "",
        });
      } else {
        toast.error(res.data.message || "Failed to add listing.");
      }
    } catch (error) {
      console.error("❌ Error:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Server error.");
    }
  };

  if (loading)
    return <div className="mt-20 text-center">Checking authentication...</div>;

  return (
    <div className="max-w-3xl px-6 py-10 mx-auto border border-gray-300 shadow-lg mt-22 bg-gray-50 rounded-xl">
      <h2 className="mb-2 text-3xl font-semibold text-center text-gray-800">
        Add Roommate Listing
      </h2>
      <div className="p-5 mb-10 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg">
        <h3 className="mb-2 text-lg font-semibold text-orange-600">
          Why Post Your Listing?
        </h3>
        <p className="mb-2">
          By adding your roommate listing, you're increasing your chances to find
          the perfect roommate faster. Please provide honest and detailed
          information to help others make the best decision.
        </p>
        <p>
          All listings are reviewed regularly to maintain quality and safety on
          the platform.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-1 font-semibold">Title*</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Location*</label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Rent*</label>
          <input
            type="number"
            name="rent"
            value={form.rent}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Photo URL*</label>
          <input
            type="text"
            name="photoUrl"
            value={form.photoUrl}
            onChange={handleChange}
            required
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
          <label className="block mb-1 font-semibold">Description*</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Contact Info*</label>
          <input
            type="tel"
            name="contactInfo"
            value={form.contactInfo}
            onChange={handleChange}
            required
            placeholder="Enter your Phone number"
            pattern="[0-9]+"
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Availability*</label>
          <select
            name="availability"
            value={form.availability}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="available">Available</option>
            <option value="not available">Not Available</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Name*</label>
          <input
            type="text"
            name="creatorName"
            value={form.creatorName}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded cursor-not-allowed"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 text-lg font-semibold text-white transition-colors bg-orange-500 rounded-md hover:bg-orange-600"
        >
          ➕ Add Listing
        </button>
      </form>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default Add;
