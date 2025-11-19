// src/pages/Hotels.jsx
import React, { useState, useEffect } from "react";
import hotelsData from "../data/hotels";
import HotelCard from "../components/HotelCard";
import { FaSearch } from "react-icons/fa";

export default function Hotels() {
  const [query, setQuery] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [hotels, setHotels] = useState([]);

  // load data safely
  useEffect(() => {
    try {
      // defensive copy
      setHotels(Array.isArray(hotelsData) ? hotelsData : []);
    } catch (err) {
      console.error("Failed to set hotels data:", err);
      setHotels([]);
    }
  }, []);

  const filtered = hotels.filter(h =>
    (h.name?.toLowerCase().includes(query.toLowerCase()) ||
      h.location?.toLowerCase().includes(query.toLowerCase()))
    && (Number(h.rating) >= Number(minRating))
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Hotels & Stays</h2>
          <p className="text-gray-600">Choose from curated hotels and resorts across top destinations.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center bg-white rounded-md shadow px-3 py-2">
            <FaSearch className="text-gray-400 mr-2" />
            <input
              className="outline-none"
              placeholder="Search by city or hotel"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="search hotels"
            />
          </div>

          <select
            value={minRating}
            onChange={e => setMinRating(e.target.value)}
            className="p-2 border rounded bg-white"
            aria-label="minimum rating"
          >
            <option value={0}>All ratings</option>
            <option value={4}>4.0+</option>
            <option value={4.5}>4.5+</option>
          </select>
        </div>
      </header>

      {/* DEBUG: show if hotels array is empty */}
      {hotels.length === 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-300 p-4 mb-6">
          <p className="text-sm text-yellow-800">
            No hotel data loaded. Make sure <code>src/data/hotels.js</code> exists and exports an array.
          </p>
          <p className="text-xs text-gray-600 mt-2">(This message is only for debugging and will not appear in production.)</p>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map(h => <HotelCard key={h.id} hotel={h} />)
        ) : (
          <div className="col-span-3 text-center text-gray-500 p-8 bg-white rounded shadow">
            <p className="mb-2">No hotels match your search.</p>
            <p className="text-sm">Try clearing the search box or set rating to "All ratings".</p>
          </div>
        )}
      </div>
    </div>
  );
}
