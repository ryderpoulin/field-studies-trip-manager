"use client";

import { useParams, useRouter } from "next/navigation";

export default function TripPage() {
  const { tripId } = useParams();
  const router = useRouter();

  const trips = [
    {
      id: "1",
      name: "Yosemite Backpacking",
      date: "Nov 15–17",
      status: "Open",
    },
    { id: "2", name: "Big Sur Weekend", date: "Dec 6–8", status: "Waitlist" },
    {
      id: "3",
      name: "Joshua Tree Climbing",
      date: "Jan 10–12",
      status: "Open",
    },
  ];

  const trip = trips.find((t) => t.id === tripId);

  if (!trip) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Trip not found</h1>
        <button
          onClick={() => router.push("/")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Back to Dashboard
        </button>
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{trip.name}</h1>
      <p className="text-lg text-gray-600 mb-2">{trip.date}</p>
      <p
        className={`font-semibold mb-6 ${
          trip.status === "Open" ? "text-green-600" : "text-yellow-600"
        }`}
      >
        {trip.status}
      </p>

      <div className="flex flex-col gap-3">
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
          Randomize Roster
        </button>
        <button className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition">
          Add from Waitlist
        </button>
        <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
          Remove Participant
        </button>
      </div>

      <button
        onClick={() => router.push("/")}
        className="mt-10 text-green-700 font-medium hover:underline"
      >
        ← Back to Dashboard
      </button>
    </main>
  );
}
