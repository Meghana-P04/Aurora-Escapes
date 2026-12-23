
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut
} from "firebase/auth";

import { auth } from "../firebase/firebase";

export default function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      await sendEmailVerification(credential.user);

      await signOut(auth);

      setSuccess(
        "Account created successfully! Please verify your email before logging in."
      );

      setEmail("");
      setPassword("");
      setConfirmPassword("");

    } catch (err) {
      console.error("Signup Error:", err);

      const errors = {
        "auth/email-already-in-use":
          "This email is already registered.",

        "auth/invalid-email":
          "Please enter a valid email address.",

        "auth/weak-password":
          "Please choose a stronger password.",

        "auth/too-many-requests":
          "Too many attempts. Please try again later."
      };

      setError(
        errors[err.code] ||
        err.message ||
        "Unable to create account."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white
      flex items-center justify-center px-4 py-8 sm:py-12">

      <div className="w-full max-w-md">

        {/* BRAND */}
        <Link to="/" className="block text-center mb-8">

          <div className="text-4xl text-cyan-300 mb-2">
            ◈
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Aurora Escapes
          </h1>

          <p className="text-cyan-300 text-[10px]
            tracking-[4px] mt-2">
            TRAVEL SMARTER · GO FURTHER
          </p>

        </Link>

        {/* SIGNUP CARD */}
        <div className="bg-[#151d30] border border-white/10
          rounded-2xl p-6 sm:p-9 shadow-2xl">

          <div className="text-center mb-8">

            <p className="text-cyan-300 text-xs uppercase
              tracking-[3px]">
              Start Your Journey
            </p>

            <h2 className="text-3xl font-serif font-bold mt-3">
              Create Account
            </h2>

            <p className="text-gray-400 text-sm mt-3">
              Join Aurora Escapes and discover smarter travel.
            </p>

          </div>

          <form onSubmit={handleSignup} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="block text-sm mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="w-full bg-[#0b1020] border
                  border-white/10 rounded-xl px-4 py-3.5
                  outline-none focus:border-cyan-300
                  text-white placeholder-gray-500"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                autoComplete="new-password"
                minLength={6}
                required
                className="w-full bg-[#0b1020] border
                  border-white/10 rounded-xl px-4 py-3.5
                  outline-none focus:border-cyan-300
                  text-white placeholder-gray-500"
              />

              <p className="text-gray-500 text-xs mt-2">
                Minimum 6 characters.
              </p>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Enter password again"
                autoComplete="new-password"
                required
                className="w-full bg-[#0b1020] border
                  border-white/10 rounded-xl px-4 py-3.5
                  outline-none focus:border-cyan-300
                  text-white placeholder-gray-500"
              />
            </div>

            {/* ERROR */}
            {error && (
              <div className="bg-red-500/10 border
                border-red-400/30 text-red-300
                rounded-xl p-3 text-sm break-words">
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="bg-green-500/10 border
                border-green-400/30 text-green-300
                rounded-xl p-3 text-sm leading-6">
                {success}

                <Link
                  to="/login"
                  className="block font-semibold mt-3 underline"
                >
                  Continue to Login →
                </Link>
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-300 text-[#0b1020]
                font-bold py-3.5 rounded-xl
                hover:bg-cyan-200 transition
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>

          </form>

          <div className="border-t border-white/10 mt-6 pt-6
            text-center text-sm text-gray-400">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-cyan-300 font-semibold hover:underline"
            >
              Login
            </Link>

          </div>

        </div>

        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-gray-400 text-sm hover:text-cyan-300"
          >
            ← Back to Home
          </Link>
        </div>

      </div>

    </div>
  );
}
