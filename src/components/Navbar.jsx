

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaSuitcaseRolling } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <FaSuitcaseRolling className="text-2xl text-teal-600" />
          <div>
            <h1 className="text-lg font-semibold">ExploreTravels</h1>
            <p className="text-xs text-gray-500 -mt-1">Travel & Hospitality</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({isActive}) => 
            isActive ? "text-teal-600 font-medium" : "text-gray-700"
          }>
            Home
          </NavLink>

          <NavLink to="/packages" className={({isActive}) => 
            isActive ? "text-teal-600 font-medium" : "text-gray-700"
          }>
            Packages
          </NavLink>

          <NavLink to="/booking" className={({isActive}) => 
            isActive ? "text-teal-600 font-medium" : "text-gray-700"
          }>
            Booking
          </NavLink>

          <NavLink 
            to="/hotels" 
            className={({isActive}) => isActive ? "text-teal-600 font-medium" : "text-gray-700"}
          >
            Hotels
          </NavLink>

          <NavLink to="/contact" className={({isActive}) => 
            isActive ? "text-teal-600 font-medium" : "text-gray-700"
          }>
            Contact
          </NavLink>

          <NavLink to="/my-bookings" className={({isActive}) => 
            isActive ? "text-teal-600 font-medium" : "text-gray-700"
          }>
            My Bookings
          </NavLink>
        </nav>

        {/* Buttons Section */}
        <div className="flex items-center gap-3">
          <Link 
            to="/booking" 
            className="hidden md:inline-block bg-teal-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-teal-700"
          >
            Book Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded bg-gray-100"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-sm animate-slideDown">
          <nav className="flex flex-col p-4 space-y-3">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className="text-gray-700">Home</NavLink>
            <NavLink to="/packages" onClick={() => setMenuOpen(false)} className="text-gray-700">Packages</NavLink>
            <NavLink to="/booking" onClick={() => setMenuOpen(false)} className="text-gray-700">Booking</NavLink>
            <NavLink to="/hotels" onClick={() => setMenuOpen(false)} className="text-gray-700">Hotels</NavLink>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)} className="text-gray-700">Contact</NavLink>
            <NavLink to="/my-bookings" onClick={() => setMenuOpen(false)} className="text-gray-700">My Bookings</NavLink>

            <Link 
              to="/booking" 
              onClick={() => setMenuOpen(false)}
              className="mt-2 bg-teal-600 text-white px-4 py-2 rounded-md"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
