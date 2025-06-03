import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { PencilLine } from "lucide-react"; // 👈 Importing icon (adjust if you're using another icon lib)

const RoommateEditForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    location: "",
    rent: "",
    roomType: "",
    lifestyle: "",
    description: "",
    contact: "",
    availability: "Available",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`https://roommate-finder-server-five-ashen.vercel.app/listings/${id}`);
        if (res.data.success) {
          const data = res.data.data;
          setFormData({
            name: data.name || data.username || "",
            title: data.title || "",
            location: data.location || "",
            rent: data.rent || "",
            roomType: data.roomType || "",
            lifestyle: data.lifestyle || "",
            description: data.description || "",
            contact: data.contactInfo || "",
            availability: data.availability || "Available",
          });
        } else {
          toast.error("Listing not found");
        }
      } catch {
        toast.error("Failed to load listing");
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`https://roommate-finder-server-five-ashen.vercel.app/listings/${id}`, {
        ...formData,
        contactInfo: formData.contact,
        username: formData.name,
      });
      toast.success("Listing updated successfully!");
      navigate("/roommate-list");
    } catch {
      toast.error("Update failed. Try again.");
    }
  };

  return (
    <div className="max-w-3xl px-6 py-10 mx-auto mt-10 border border-gray-200 shadow-md bg-cyan-50 rounded-2xl">
      <h2 className="mb-6 text-3xl font-semibold text-center text-cyan-700">
        ✏️ Edit Your Roommate Listing
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Name */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Your Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., John Doe"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Title */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Listing Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Shared Apartment in Dhanmondi"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Dhanmondi, Dhaka"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Rent */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Rent (BDT)</label>
          <input
            type="number"
            name="rent"
            value={formData.rent}
            onChange={handleChange}
            placeholder="e.g., 7000"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Availability */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Availability</label>
          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <option value="Available">Available</option>
            <option value="Not Available">Not Available</option>
          </select>
        </div>

        {/* Contact */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Contact Info</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Phone or Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block mb-1 text-sm font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Tell us more about the room, roommate preferences, etc."
            rows="5"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="flex items-center justify-center w-full gap-2 py-3 font-semibold text-white transition-colors duration-300 rounded-md bg-cyan-600 hover:bg-cyan-700"
          >
            <PencilLine className="w-5 h-5" /> Update Listing
          </button>
        </div>
      </form>
    </div>
  );
};

export default RoommateEditForm;
