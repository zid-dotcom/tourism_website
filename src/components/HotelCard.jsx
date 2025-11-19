// src/components/HotelCard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function HotelCard({ hotel }) {
  if (!hotel) return null;

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="h-44 md:h-48 bg-gray-100">
        <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{hotel.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{hotel.location}</p>

        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-sm text-gray-600">Rating: <span className="font-medium text-gray-800">{hotel.rating}</span></p>
            <p className="text-teal-600 font-bold mt-1">₹ {hotel.pricePerNight?.toLocaleString()}</p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <Link to={`/hotels/${hotel.id}`} className="text-sm text-gray-600 hover:underline">View</Link>
            <Link to={`/hotels/${hotel.id}#book`} className="bg-teal-600 text-white px-3 py-1 rounded-md text-sm">Book</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
