import React, { useEffect, useState } from "react";

export default function MyBookings() {
  const [hotelBookings, setHotelBookings] = useState([]);
  const [packageBookings, setPackageBookings] = useState([]);

  useEffect(() => {
    const hotels = JSON.parse(localStorage.getItem("hotelBookings") || "[]");
    const packages = JSON.parse(localStorage.getItem("packageBookings") || "[]");

    setHotelBookings(hotels);
    setPackageBookings(packages);
  }, []);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {/* ------------------ PACKAGE BOOKINGS ------------------ */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-3 text-teal-700">Package Bookings</h2>

        {packageBookings.length === 0 ? (
          <p className="text-gray-500">No package bookings found.</p>
        ) : (
          <div className="space-y-4">
            {packageBookings.map((b) => (
              <div
                key={b.id}
                className="bg-white p-4 rounded-lg shadow border"
              >
                <h3 className="text-lg font-bold">{b.packageName}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Name: <span className="font-medium">{b.name}</span>
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Email: {b.email}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Date: {b.date}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Booking ID: <span className="font-mono">{b.id}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ------------------ HOTEL BOOKINGS ------------------ */}
      <div>
        <h2 className="text-xl font-semibold mb-3 text-teal-700">Hotel Bookings</h2>

        {hotelBookings.length === 0 ? (
          <p className="text-gray-500">No hotel bookings found.</p>
        ) : (
          <div className="space-y-4">
            {hotelBookings.map((b) => (
              <div
                key={b.id}
                className="bg-white p-4 rounded-lg shadow border"
              >
                <h3 className="text-lg font-bold">{b.hotelName}</h3>

                <p className="text-sm text-gray-600 mt-1">
                  Guest: {b.name}
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  Check-in: {b.checkin}
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  Nights: {b.nights}, Rooms: {b.rooms}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Booking ID: <span className="font-mono">{b.id}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
