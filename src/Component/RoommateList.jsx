import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Swal from "sweetalert2";

const RoommateList = () => {
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [user, setUser] = useState(null);

  const auth = getAuth();

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Fetch listings using user's email
  const fetchData = async () => {
    if (!user?.email) {
      console.warn("⛔ No email found on user");
      return;
    }

    try {
      setLoading(true);
      console.log("📤 Fetching listings for:", user.email);

      const res = await axios.get("http://localhost:3000/listings-by-email", {
        params: { email: user.email },
      });

      if (res.data.success && Array.isArray(res.data.data)) {
        setRoommates(res.data.data);
      } else {
        toast.error("❌ Invalid response format from server");
        console.log("❌ Response:", res.data);
      }
    } catch (error) {
      toast.error("❌ Fetch error: " + error.message);
      console.error("❌ Axios error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  // Handle delete
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to undo this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      setDeletingId(id);
      const res = await axios.delete(`http://localhost:3000/listings/${id}`);
      if (res.data.success) {
        setRoommates((prev) => prev.filter((item) => item._id !== id));

        await Swal.fire({
          title: "Deleted!",
          text: "Your listing has been deleted.",
          icon: "success",
        });
      } else {
        toast.error("❌ Delete failed");
      }
    } catch (error) {
      toast.error("❌ Delete error: " + error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-6xl p-6 mx-auto">
      <h2 className="mb-8 text-3xl font-semibold text-slate-800">
        🧑‍🤝‍🧑 Your Roommate Listings
      </h2>

      {loading ? (
        <p className="text-center text-slate-500">Loading...</p>
      ) : !user ? (
        <div className="p-6 mt-6 text-center border border-blue-200 bg-blue-50 rounded-xl">
          <h3 className="mb-2 text-xl font-semibold text-blue-700">No Listings Available</h3>
          <p className="text-blue-600">
            Please{" "}
            <Link to="/login" className="font-medium text-blue-700 underline">
              login
            </Link>{" "}
            or{" "}
            <Link to="/signup" className="font-medium text-blue-700 underline">
              register
            </Link>{" "}
            to view roommate listings.
          </p>
        </div>
      ) : roommates.length === 0 ? (
        <p className="text-center text-slate-500">No listings found.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-md rounded-xl">
          <table className="min-w-full text-sm text-left text-slate-700">
            <thead className="text-xs tracking-wider uppercase bg-slate-100 text-slate-600">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Rent</th>
                <th className="px-6 py-4">Availability</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {roommates.map((item) => (
                <tr key={item._id} className="transition duration-200 border-t border-gray-300 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium">{item.title}</td>
                  <td className="px-6 py-4">{item.location}</td>
                  <td className="px-6 py-4">${item.rent}</td>
                  <td className="px-6 py-4">{item.availability}</td>
                  <td className="px-6 py-4 space-x-2">
                    <Link to={`/edit-roommate/${item._id}`}>
                      <button className="px-4 py-1.5 rounded-md text-sm font-medium text-white bg-yellow-400 hover:bg-yellow-500 transition">
                        Edit
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDelete(item._id)}
                      disabled={deletingId === item._id}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium text-white transition ${
                        deletingId === item._id
                          ? "bg-red-300 cursor-not-allowed"
                          : "bg-red-500 hover:bg-red-600"
                      }`}
                    >
                      {deletingId === item._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RoommateList;
