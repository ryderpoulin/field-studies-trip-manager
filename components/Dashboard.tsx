"use client";

import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const mockTrips = [
    { id: 1, name: "Yosemite Backpacking", date: "Nov 15–17", status: "Open" },
    { id: 2, name: "Big Sur Weekend", date: "Dec 6–8", status: "Waitlist" },
    { id: 3, name: "Joshua Tree Climbing", date: "Jan 10–12", status: "Open" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Field Studies Trip Dashboard
      </h1>

      <div className="grid gap-6 w-full max-w-md">
        {mockTrips.map((trip) => (
          <div
            key={trip.id}
            className="bg-white shadow-md rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-all"
          >
            <h2 className="text-2xl font-semibold text-gray-800">
              {trip.name}
            </h2>
            <p className="text-gray-600">{trip.date}</p>
            <p
              className={`text-sm font-medium mt-1 ${
                trip.status === "Open" ? "text-green-600" : "text-yellow-600"
              }`}
            >
              {trip.status}
            </p>

            <button
              onClick={() => router.push(`/trip/${trip.id}`)}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Manage Trip
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
