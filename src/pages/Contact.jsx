import React, { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState(null); // null | "error" | "success"

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return false;
    }
    // basic email check
    if (!/\S+@\S+\.\S+/.test(form.email)) return false;
    return true;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }

    // demo: save to localStorage as "sentMessages"
    const stored = JSON.parse(localStorage.getItem("sentMessages") || "[]");
    stored.push({ ...form, date: new Date().toISOString() });
    localStorage.setItem("sentMessages", JSON.stringify(stored));

    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });

    // clear success after a short time
    setTimeout(() => setStatus(null), 4000);
  }

  const inputClass = "w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-200";

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="md:flex">
          {/* Left: form */}
          <div className="md:w-2/3 p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Get in touch</h2>
            <p className="mt-2 text-gray-600">Have questions or need help planning your trip? Send us a message and we'll respond within 24 hours.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Email address *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Booking enquiry, custom package, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  className={inputClass}
                  placeholder="Tell us what you need..."
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Note:</span> We will never share your personal info.
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md shadow-sm"
                >
                  Send message
                </button>
              </div>

              {status === "error" && (
                <div className="text-sm text-red-600">Please fill in required fields with a valid email.</div>
              )}
              {status === "success" && (
                <div className="text-sm text-green-600">Message sent! We'll contact you shortly.</div>
              )}
            </form>
          </div>

          {/* Right: contact info */}
          <aside className="md:w-1/3 bg-teal-50 p-6">
            <h3 className="text-lg font-semibold text-gray-800">Contact details</h3>

            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded shadow-sm">
                  <FiMail className="text-teal-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-800">support@exploretravels.example</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded shadow-sm">
                  <FiPhone className="text-teal-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium text-gray-800">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded shadow-sm">
                  <FiMapPin className="text-teal-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-medium text-gray-800">Sample Office, MG Road, City, India</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm text-gray-600 mb-2">Follow us</p>
              <div className="flex items-center gap-3">
                <a href="#" aria-label="Facebook" className="p-2 bg-white rounded shadow-sm hover:bg-gray-100"><FaFacebookF /></a>
                <a href="#" aria-label="Instagram" className="p-2 bg-white rounded shadow-sm hover:bg-gray-100"><FaInstagram /></a>
                <a href="#" aria-label="Twitter" className="p-2 bg-white rounded shadow-sm hover:bg-gray-100"><FaTwitter /></a>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm text-gray-600 mb-2">Office hours</p>
              <p className="text-gray-800 font-medium">Mon — Sat: 09:00 — 18:00</p>
              <p className="text-gray-500 text-sm mt-1">Sun: Closed</p>
            </div>

            <div className="mt-6">
              <div className="w-full h-28 bg-gray-200 rounded overflow-hidden shadow-inner">
                {/* Map placeholder — replace with real map/embed when ready */}
                <img
                  alt="map placeholder"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_on7nODd39tyEXJisjOL_HyBvrQPTVA1pIA&s"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
