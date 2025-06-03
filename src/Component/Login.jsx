import React, { useState, useContext } from "react";
import { auth } from "../Firebase/Firebase.config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { AuthContext } from "../Provider/Provider";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaGoogle, FaFacebook, FaGithub } from "react-icons/fa";

const LoginSignup = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { setUser } = useContext(AuthContext);

  const validatePassword = (password) =>
    /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/.test(password);

  const clearForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setPhotoURL("");
    setError("");
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isSignup) {
        if (!validatePassword(password)) {
          setError(
            "Password must be 6+ characters, include 1 number & 1 special character."
          );
          return;
        }

        const result = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(result.user, { displayName: name, photoURL });

        // Save user to your backend
        await fetch("https://roommate-finder-server-five-ashen.vercel.app/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            photoURL,
          }),
        });

        setUser({ ...result.user, displayName: name, photoURL });
        toast.success("Sign up successful!");
        clearForm();
        navigate("/");
      } else {
        const result = await signInWithEmailAndPassword(auth, email, password);
        setUser(result.user);
        toast.success("Login successful!");
        clearForm();
        navigate("/");
      }
    } catch (err) {
      toast.error("Login failed!");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      // Save Google user to backend
      await fetch("https://roommate-finder-server-five-ashen.vercel.app/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.user.displayName,
          email: result.user.email,
          photoURL: result.user.photoURL,
        }),
      });

      setUser(result.user);
      toast.success("Logged in with Google!");
      navigate("/");
    } catch (err) {
      toast.error("Google login failed");
    }
  };

  return (
    <div className="relative my-8  max-w-[900px] mx-auto rounded-2xl overflow-hidden shadow-xl bg-white flex flex-col md:flex-row min-h-[480px]">
      {/* Left Panel */}
      <div className="w-full md:w-[260px] bg-gradient-to-b from-green-700 to-green-500 text-white p-6 md:p-8 flex flex-col justify-center items-center">
        <div className="text-center">
          <h3 className="mb-4 text-lg font-semibold">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
          </h3>
          <p className="mb-6 md:mb-8">
            {isSignup ? "Please sign in!" : "Please sign up!"}
          </p>
          <button
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
            }}
            className="px-6 py-2 text-sm font-semibold tracking-wider uppercase transition border border-white rounded-full hover:bg-white hover:text-green-700"
          >
            {isSignup ? "Sign In" : "Sign Up"}
          </button>
        </div>
      </div>

      {/* Right Panel */}
      <div className="relative w-full h-auto overflow-hidden md:flex-1">
        <div
          className={`flex w-[200%] md:w-[1280px] transition-transform duration-700 ease-in-out ${
            isSignup ? "-translate-x-1/2 md:-translate-x-[640px]" : "translate-x-0"
          }`}
        >
          {/* Sign In Form */}
          <div className="w-1/2 md:w-[640px] h-full p-6 md:p-12">
            <h2 className="mb-8 text-3xl font-semibold text-center md:text-4xl">Welcome</h2>
            <form onSubmit={handleAuth} className="flex flex-col items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email"
                className="mb-6 w-full max-w-[260px] py-2 border-b text-center border-gray-400 focus:outline-none focus:border-green-500"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Password"
                className="mb-6 w-full max-w-[260px] py-2 border-b text-center border-gray-400 focus:outline-none focus:border-green-500"
              />
              {error && <p className="mb-4 text-sm text-red-500">{error}</p>}
              <button
                type="submit"
                className="w-full max-w-[260px] h-9 bg-yellow-400 rounded-full text-white uppercase font-semibold hover:bg-yellow-500 transition"
              >
                Sign In
              </button>
            </form>
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handleGoogleLogin}
                className="text-xl text-green-600"
              >
                <FaGoogle />
              </button>
              <button className="text-xl text-gray-400 cursor-not-allowed" disabled>
                <FaFacebook />
              </button>
              <button className="text-xl text-gray-400 cursor-not-allowed" disabled>
                <FaGithub />
              </button>
            </div>
          </div>

          {/* Sign Up Form */}
          <div className="w-1/2 md:w-[640px] h-full p-6 md:p-12">
            <h2 className="mb-8 text-3xl font-semibold text-center md:text-4xl">Create your Account</h2>
            <form onSubmit={handleAuth} className="flex flex-col items-center">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="mb-6 w-full max-w-[260px] py-2 border-b text-center border-gray-400 focus:outline-none focus:border-green-500"
                required={isSignup}
              />
              <input
                type="text"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                placeholder="Profile Image URL"
                className="mb-6 w-full max-w-[260px] py-2 border-b text-center border-gray-400 focus:outline-none focus:border-green-500"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email"
                className="mb-6 w-full max-w-[260px] py-2 border-b text-center border-gray-400 focus:outline-none focus:border-green-500"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Password"
                className="mb-6 w-full max-w-[260px] py-2 border-b text-center border-gray-400 focus:outline-none focus:border-green-500"
              />
              {error && <p className="mb-4 text-sm text-red-500">{error}</p>}
              <button
                type="submit"
                className="w-full max-w-[260px] h-9 bg-yellow-400 rounded-full text-white uppercase font-semibold hover:bg-yellow-500 transition"
              >
                Sign Up
              </button>
            </form>
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handleGoogleLogin}
                className="text-xl text-green-600"
              >
                <FaGoogle />
              </button>
              <button className="text-xl text-gray-400 cursor-not-allowed" disabled>
                <FaFacebook />
              </button>
              <button className="text-xl text-gray-400 cursor-not-allowed" disabled>
                <FaGithub />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
