// src/pages/HotelDetails.jsx
import React from "react";
import { useParams } from "react-router-dom";
import hotels from "../data/hotels";
import HotelBookingForm from "../components/HotelBookingForm";

export default function HotelDetails() {
  const { id } = useParams();

  // find the hotel based on URL param
  const hotel = hotels.find(h => h.id === id) || hotels[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* LEFT SIDE: IMAGES + DETAILS */}
        <div className="md:col-span-2">
          <div className="rounded overflow-hidden shadow bg-white">
            <img
              src={hotel.img}
              alt={hotel.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h1 className="text-2xl font-bold">{hotel.name}</h1>
              <p className="text-sm text-gray-600 mt-1">
                {hotel.location} • Rating:{" "}
                <span className="font-semibold">{hotel.rating}</span>
              </p>

              <p className="mt-4 text-gray-700">{hotel.description}</p>

              {/* Rooms */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold">Available Room Types</h3>
                <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-2">
                  {hotel.rooms.map((r) => (
                    <div
                      key={r}
                      className="p-3 border rounded text-sm bg-gray-50"
                    >
                      {r}
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold">Hotel Highlights</h3>
                <ul className="list-disc list-inside mt-2 text-gray-600">
                  {hotel.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: BOOKING FORM */}
        <aside className="bg-white p-4 rounded shadow h-fit">
          <div className="text-center mb-4">
            <p className="text-sm text-gray-600">Starting from</p>
            <p className="text-2xl font-bold text-teal-600">
              ₹ {hotel.pricePerNight.toLocaleString()} / night
            </p>
            <p className="text-xs text-gray-500 mt-1">Inclusive of taxes (estimated)</p>
          </div>

          {/* Booking form */}
          <HotelBookingForm hotel={hotel} />
        </aside>
      </div>
    </div>
  );
}
