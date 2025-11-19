import React, { useState } from "react";
import dayjs from "dayjs";

export default function HotelBookingForm({ hotel }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkin: dayjs().add(2, "day").format("YYYY-MM-DD"),
    nights: 1,
    rooms: 1,
    notes: ""
  });

  const [confirmed, setConfirmed] = useState(null);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      id: "HOTEL-" + Math.floor(Math.random() * 900000 + 100000),
      hotelId: hotel.id,
      hotelName: hotel.name,
      ...form
    };

    const existing = JSON.parse(localStorage.getItem("hotelBookings") || "[]");
    existing.push(booking);
    localStorage.setItem("hotelBookings", JSON.stringify(existing));

    setConfirmed(booking);
  };

  if (confirmed) {
    return (
      <div className="p-4 bg-white rounded shadow">
        <h3 className="text-xl font-semibold text-teal-600">Hotel Booking Confirmed!</h3>
        <p className="mt-1 text-gray-700">Booking ID: <span className="font-mono">{confirmed.id}</span></p>
        <p className="mt-2 text-gray-700">Guest: {confirmed.name}</p>
        <p className="mt-1 text-gray-700">
          Check-in: {dayjs(confirmed.checkin).format("DD MMM YYYY")}
        </p>
      </div>
    );
  }

  const total = hotel.pricePerNight * Number(form.nights) * Number(form.rooms);

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-2">Book this hotel</h3>

      <div>
        <label className="text-sm block">Full Name *</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-sm block">Email *</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="text-sm block">Phone *</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="text-sm block">Check-in *</label>
          <input
            name="checkin"
            type="date"
            value={form.checkin}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="text-sm block">Nights *</label>
          <input
            name="nights"
            type="number"
            min="1"
            value={form.nights}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="text-sm block">Rooms *</label>
          <input
            name="rooms"
            type="number"
            min="1"
            value={form.rooms}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>
      </div>

      <div>
        <label className="text-sm block">Notes (optional)</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        ></textarea>
      </div>

      <div className="flex justify-between items-center mt-4">
        <div>
          <p className="text-xs text-gray-600">Estimated price</p>
          <p className="text-xl font-bold text-teal-600">₹ {total.toLocaleString()}</p>
        </div>

        <button
          type="submit"
          className="bg-teal-600 text-white px-4 py-2 rounded shadow"
        >
          Confirm Booking
        </button>
      </div>
    </form>
  );
}
