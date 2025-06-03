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
  Eye,
  X,
} from "lucide-react";

const RoommateList = () => {
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [user, setUser] = useState(null);

  const [selectedRoommate, setSelectedRoommate] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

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
          ? await axios.get("https://roommate-finder-server-five-ashen.vercel.app/listings-by-email", {
              params: { email: user.email },
            })
          : await axios.get("https://roommate-finder-server-five-ashen.vercel.app/listings-public");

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
      const res = await axios.delete(`https://roommate-finder-server-five-ashen.vercel.app/listings/${id}`);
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

  const openModal = (item) => {
    setSelectedRoommate(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedRoommate(null);
    setModalOpen(false);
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
        ) : !user ? (
          <div className="p-6 text-center bg-yellow-100 border border-yellow-300 rounded-lg">
            <h2 className="mb-2 text-xl font-semibold text-yellow-800">Access Restricted</h2>
            <p className="mb-4 text-gray-700">
              Please <Link to="/login" className="font-semibold text-purple-700 underline">log in</Link> or{" "}
              <Link to="/signup" className="font-semibold text-purple-700 underline">sign up</Link> to view your listings.
            </p>
          </div>
        ) : roommates.length === 0 ? (
          <p className="text-lg text-gray-600">No listings found.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roommates.map((item) => (
              <div
                key={item._id}
                className="p-5 transition-shadow border border-gray-200 rounded-lg shadow-sm bg-green-50 hover:shadow-md"
              >
                <h3 className="mb-2 text-xl font-bold text-green-800">
                  {item.title}
                </h3>
                <p className="text-gray-700">
                  <span className="font-semibold">Name:</span>{" "}
                  {item.name || item.username || "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Location:</span> {item.location}
                </p>
                <p className="mb-3 text-gray-700">
                  <span className="font-semibold">Rent:</span> {item.rent} TK
                </p>

                <div className="flex flex-wrap gap-3 mt-3">
                  <Link
                    to={`/edit-roommate/${item._id}`}
                    className="inline-flex items-center px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
                  >
                    <Pencil className="w-4 h-4 mr-1" />
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(item._id)}
                    disabled={deletingId === item._id}
                    className={`inline-flex items-center px-3 py-1 text-sm font-medium text-white rounded ${
                      deletingId === item._id
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </button>

                  <button
                    onClick={() => openModal(item)}
                    className="inline-flex items-center px-3 py-1 text-sm font-medium text-white bg-green-600 rounded hover:bg-green-700"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {modalOpen && selectedRoommate && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg p-6 bg-white rounded-lg shadow-lg"
          >
            <div className="flex justify-between mb-4">
              <h3 className="text-xl font-bold text-green-800">
                {selectedRoommate.title}
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <p>
              <strong>Name: </strong>{" "}
              {selectedRoommate.name || selectedRoommate.username || "N/A"}
            </p>
            <p>
              <strong>Location: </strong> {selectedRoommate.location}
            </p>
            <p>
              <strong>Rent: </strong> {selectedRoommate.rent} TK
            </p>
            <p className="mt-4 whitespace-pre-wrap">
              <strong>Description: </strong>{" "}
              {selectedRoommate.description || "No description available."}
            </p>

            <div className="mt-6 text-right">
              <button
                onClick={closeModal}
                className="px-4 py-2 font-semibold text-white bg-green-600 rounded hover:bg-green-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoommateList;
