"use client";

import { useState } from "react";
import Dashboard from "../components/Dashboard";

export default function Home() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  const correctPassword = "@HighSierra4"; // change this anytime

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === correctPassword) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password. Try again.");
    }
  };

  if (authenticated) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Dashboard />
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 via-sky-100 to-blue-200 p-12">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-10 shadow-xl flex flex-col items-center w-full max-w-sm">
        <h1 className="text-5xl font-extrabold text-green-800 tracking-tight mb-8 drop-shadow-md">
          Field Studies Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-full max-w-xs"
        >
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="border border-green-300 rounded-lg px-4 py-2 text-center text-gray-700 focus:outline-none focus:ring-4 focus:ring-green-200 shadow-sm transition"
          />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 active:bg-green-800 focus:ring-4 focus:ring-green-300 transition-all shadow-md"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
