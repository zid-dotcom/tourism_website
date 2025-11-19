import React from "react";

export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-10 ">
      <div className="container mx-auto px-4 py-8 text-center text-sm text-gray-600">
        <p>© {new Date().getFullYear()} ExploreTravels. Built with ❤️</p>
        <p className="mt-1">"Crafting unforgettable journeys with a clean and intuitive travel booking experience."</p>
      </div>
    </footer>
  )
}
