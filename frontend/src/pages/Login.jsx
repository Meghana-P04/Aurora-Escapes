
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut
} from "firebase/auth";

import { auth } from "../firebase/firebase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resetting, setResetting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = credential.user;

      await user.reload();

      if (!user.emailVerified) {
        await signOut(auth);

        setError(
          "Please verify your email before logging in."
        );

        return;
      }

      setSuccess("Login successful! Redirecting...");

      navigate("/", { replace: true });

    } catch (err) {
      console.error(err);

      const errors = {
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/user-not-found": "No account found with this email.",
        "auth/wrong-password": "Incorrect password.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
        "auth/user-disabled": "This account has been disabled."
      };

      setError(
        errors[err.code] ||
        err.message ||
        "Something went wrong."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    try {
      setResetting(true);

      await sendPasswordResetEmail(auth, email.trim());

      setSuccess("Password reset link sent. Check your inbox.");

    } catch (err) {
      setError(err.message);
    } finally {
      setResetting(false);
    }
  };

  const handleResendVerification = async () => {
    setError("");
    setSuccess("");

    if (!email.trim() || !password) {
      setError("Enter your email and password first.");
      return;
    }

    try {
      setResending(true);

      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      await credential.user.reload();

      if (credential.user.emailVerified) {
        setSuccess("Your email is already verified.");
      } else {
        await sendEmailVerification(credential.user);

        setSuccess("Verification email sent again.");
      }

      await signOut(auth);

    } catch (err) {
      setError(err.message);
    } finally {
      setResending(false);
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

        {/* LOGIN CARD */}
        <div className="bg-[#151d30] border border-white/10
          rounded-2xl p-6 sm:p-9 shadow-2xl">

          <div className="text-center mb-8">

            <p className="text-cyan-300 text-xs uppercase
              tracking-[3px]">
              Welcome Back
            </p>

            <h2 className="text-3xl font-serif font-bold mt-3">
              Sign In
            </h2>

            <p className="text-gray-400 text-sm mt-3">
              Continue your journey with Aurora Escapes.
            </p>

          </div>

          <form onSubmit={handleLogin} className="space-y-5">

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

            <div>
              <label className="block text-sm mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full bg-[#0b1020] border
                  border-white/10 rounded-xl px-4 py-3.5
                  outline-none focus:border-cyan-300
                  text-white placeholder-gray-500"
              />
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={resetting}
                className="text-cyan-300 text-sm hover:underline
                  disabled:opacity-50"
              >
                {resetting ? "Sending..." : "Forgot Password?"}
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border
                border-red-400/30 text-red-300
                rounded-xl p-3 text-sm break-words">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-500/10 border
                border-green-400/30 text-green-300
                rounded-xl p-3 text-sm">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || resending}
              className="w-full bg-cyan-300 text-[#0b1020]
                font-bold py-3.5 rounded-xl
                hover:bg-cyan-200 transition
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Login →"}
            </button>

            <button
              type="button"
              onClick={handleResendVerification}
              disabled={resending || loading}
              className="w-full text-cyan-300 text-sm
                py-2 hover:underline disabled:opacity-50"
            >
              {resending
                ? "Sending verification email..."
                : "Resend Verification Email"}
            </button>

          </form>

          <div className="border-t border-white/10 mt-6 pt-6
            text-center text-sm text-gray-400">

            Don't have an account?{" "}

            <Link
              to="/signup"
              className="text-cyan-300 font-semibold hover:underline"
            >
              Create Account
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
