import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Swal from "sweetalert2";
import {
  Home,
  User,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

const RoommateList = () => {
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [user, setUser] = useState(null);

  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchRoommates = async () => {
      try {
        setLoading(true);
        const res = user?.email
          ? await axios.get("http://localhost:3000/listings-by-email", {
              params: { email: user.email },
            })
          : await axios.get("http://localhost:3000/listings-public");

        if (res.data.success && Array.isArray(res.data.data)) {
          setRoommates(res.data.data);
        } else {
          toast.error("❌ Unexpected response from server.");
        }
      } catch (error) {
        toast.error("❌ Failed to load listings: " + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRoommates();
  }, [user]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete listing?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#9ca3af",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      setDeletingId(id);
      const res = await axios.delete(`http://localhost:3000/listings/${id}`);
      if (res.data.success) {
        setRoommates((prev) => prev.filter((item) => item._id !== id));
        await Swal.fire("Deleted!", "Listing removed.", "success");
      } else {
        toast.error("❌ Delete failed.");
      }
    } catch (error) {
      toast.error("❌ Error: " + error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white md:flex-row">
      {/* Sidebar */}
      <aside className="w-full p-4 bg-gray-200 shadow-md md:w-64">
        <nav className="flex flex-col items-center space-y-4 md:items-start">
          <Link
            to="/"
            className="flex items-center space-x-2 text-xl font-semibold text-green-600 hover:text-green-800"
          >
            <Home className="w-6 h-6" /> <span>Home</span>
          </Link>
          <Link
            to="/addPage"
            className="flex items-center space-x-2 text-lg font-bold text-gray-700 hover:text-green-600"
          >
            <Plus className="w-6 h-6" /> <span>Add Listing</span>
          </Link>
          <Link
            to="/profile"
            className="flex items-center space-x-2 text-lg font-bold text-gray-700 hover:text-green-600"
          >
            <User className="w-6 h-6" /> <span>Profile</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6">
        <h1 className="mb-4 text-2xl font-bold text-green-700 md:text-3xl">
          Overview
        </h1>

        <h2 className="mb-4 text-xl font-semibold text-gray-800 md:text-2xl">
          Recent Declarations
        </h2>

        {loading ? (
          <p className="text-lg">Loading...</p>
        ) : roommates.length === 0 ? (
          <p className="text-lg">No listings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full overflow-hidden text-sm bg-white shadow-md md:text-base rounded-xl">
              <thead className="text-white bg-green-600">
                <tr>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Location</th>
                  <th className="px-4 py-3 text-left">Rent</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-800 bg-green-50">
                {roommates.map((item) => (
                  <tr
                    key={item._id}
                    className="transition-colors duration-200 border-b border-gray-300 hover:bg-green-100"
                  >
                    <td className="px-4 py-3 font-medium">{item.title}</td>
                    <td className="px-4 py-3">
                      {item.name || item.username || "N/A"}
                    </td>
                    <td className="px-4 py-3">{item.location}</td>
                    <td className="px-4 py-3">{item.rent} TK</td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-3">
                        <Link to={`/edit-roommate/${item._id}`}>
                          <span className="text-blue-600 hover:text-blue-800">
                            <Pencil className="w-5 h-5" />
                          </span>
                        </Link>
                        <button
                          onClick={() => handleDelete(item._id)}
                          disabled={deletingId === item._id}
                          className={
                            deletingId === item._id
                              ? "text-gray-400 cursor-not-allowed"
                              : "text-red-600 hover:text-red-800"
                          }
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default RoommateList;
