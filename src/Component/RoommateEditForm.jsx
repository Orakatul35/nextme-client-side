import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const RoommateEditForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",           // Added field
    title: "",
    location: "",
    rent: "",
    roomType: "",
    lifestyle: "",
    description: "",
    contact: "",
    availability: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/listings/${id}`);
        if (res.data.success) {
          const data = res.data.data;
          setFormData({
            name: data.name || data.username || "", // Set name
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
      await axios.put(`http://localhost:3000/listings/${id}`, {
        ...formData,
        contactInfo: formData.contact,
        username: formData.name, // Send updated name as "username"
      });
      toast.success("Listing updated");
      navigate("/roommate-list");
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="max-w-2xl p-6 mx-auto mt-10 bg-white shadow-lg rounded-2xl">
      <h2 className="mb-6 text-2xl font-bold text-slate-800">📝 Edit Roommate Listing</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name Input */}
        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">Your Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., John Doe"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Shared Apartment in Dhanmondi"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Dhanmondi, Dhaka"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">Rent (BDT)</label>
          <input
            name="rent"
            type="number"
            value={formData.rent}
            onChange={handleChange}
            placeholder="e.g., 7000"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">Availability</label>
          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="Available">Available</option>
            <option value="Not Available">Not Available</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Tell us more about the room, roommates, rules..."
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">Contact Info</label>
          <input
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Phone or Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 text-white transition-colors duration-300 bg-blue-600 border-gray-300 rounded-md hover:bg-blue-700"
        >
          Update Listing
        </button>
      </form>
    </div>
  );
};

export default RoommateEditForm;
