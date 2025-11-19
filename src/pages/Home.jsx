import React from "react";
import { Link } from "react-router-dom";
import packages from "../data/packages";
import PackageCard from "../components/PackageCard";

export default function Home(){
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="bg-gradient-to-r from-teal-50 to-white rounded-lg p-8 mb-8">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-3xl font-bold">Discover your next adventure</h2>
            <p className="mt-3 text-gray-600">Curated travel packages across India — cultural routes, beaches, nature and more. Book easily with our simple front-end booking flow.</p>
            <div className="mt-6">
              <Link to="/packages" className="bg-teal-600 text-white px-4 py-2 rounded-md mr-3">View Packages</Link>
              <Link to="/contact" className="text-gray-700">Contact us</Link>
            </div>
          </div>
          <div>
            <div className="h-56 md:h-64 rounded-lg overflow-hidden shadow">
              <img alt="hero" src="https://images.unsplash.com/photo-1707343848552-893e05dba6ac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxzZWFyY2h8MTF8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D" className="w-full h-full object-cover"/>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">Popular packages</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}
        </div>
      </section>
    </div>
  )
}
