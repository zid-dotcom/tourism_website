


import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import packages from "../data/packages";
import dayjs from "dayjs";

export default function BookingForm(){
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preId = searchParams.get("id");

  const [selectedPkg, setSelectedPkg] = useState(() => {
    return packages.find(p => p.id === preId) || packages[0];
  });

  useEffect(()=>{
    if(preId){
      const p = packages.find(x => x.id === preId);
      if(p) setSelectedPkg(p);
    }
  }, [preId]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: dayjs().add(2, "day").format("YYYY-MM-DD"),
    pax: 2,
    notes: ""
  });

  const [confirmed, setConfirmed] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e){
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e){
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      alert("Please fill required fields (name & email).");
      return;
    }

    setSubmitting(true);

    // build booking object (includes both packageTitle and packageName)
    const booking = {
      id: "PKG-" + Math.floor(Math.random()*900000 + 100000),
      packageId: selectedPkg.id,
      packageTitle: selectedPkg.title,
      packageName: selectedPkg.title, // for MyBookings.jsx
      name: form.name,
      email: form.email,
      phone: form.phone,
      date: form.date,
      pax: form.pax,
      notes: form.notes,
      createdAt: new Date().toISOString()
    };

    try {
      // Save to legacy "bookings" (if other parts rely on it)
      const existingLegacy = JSON.parse(localStorage.getItem("bookings") || "[]");
      existingLegacy.push(booking);
      localStorage.setItem("bookings", JSON.stringify(existingLegacy));

      // Save to dedicated packageBookings key (used by MyBookings)
      const existingPkg = JSON.parse(localStorage.getItem("packageBookings") || "[]");
      existingPkg.push(booking);
      localStorage.setItem("packageBookings", JSON.stringify(existingPkg));

      setConfirmed(booking);

      // optional: navigate to query param for external confirmation handling
      setTimeout(()=> {
        navigate("/booking?confirmed=true");
      }, 700);

      // nice UX: scroll to confirmation after render
      setTimeout(() => {
        const el = document.querySelector("#pkg-booking-confirmation");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } catch (err) {
      console.error("Failed to save booking:", err);
      alert("Failed to save booking. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if(confirmed){
    return (
      <div id="pkg-booking-confirmation" className="max-w-3xl mx-auto p-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-teal-600">Booking Confirmed</h2>
          <p className="mt-2 text-gray-700">Booking ID: <span className="font-mono">{confirmed.id}</span></p>
          <p className="mt-1">Package: {confirmed.packageTitle}</p>
          <p className="mt-1">Name: {confirmed.name}</p>
          <p className="mt-1">Date: {dayjs(confirmed.date).format("DD MMM, YYYY")}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-2">Book a package</h2>

        <label className="block text-sm text-gray-600 mb-2">Selected Package</label>
        <select
          className="w-full p-2 border rounded mb-4"
          value={selectedPkg.id}
          onChange={e => {
            const p = packages.find(x => x.id === e.target.value);
            setSelectedPkg(p || packages[0]);
          }}
        >
          {packages.map(p => <option key={p.id} value={p.id}>{p.title} — ₹{p.price}</option>)}
        </select>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm">Full name</label>
            <input name="name" required value={form.name} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Your name" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm">Email</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange} className="w-full p-2 border rounded" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm">Phone</label>
              <input name="phone" required value={form.phone} onChange={handleChange} className="w-full p-2 border rounded" placeholder="+91 98765 43210" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm">Start date</label>
              <input name="date" type="date" value={form.date} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm">Travellers</label>
              <input name="pax" type="number" min="1" value={form.pax} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
          </div>

          <div>
            <label className="block text-sm">Notes (optional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows="3" className="w-full p-2 border rounded" placeholder="Any special requests"></textarea>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div>
              <p className="text-sm text-gray-600">Total estimate</p>
              <p className="text-lg font-bold text-teal-600">₹ {(selectedPkg.price * (form.pax || 1)).toLocaleString()}</p>
            </div>
            <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded-md" disabled={submitting}>
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
