import React from "react";
import { Link } from "react-router-dom";

export default function PackageCard({ pkg }){
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="h-44 md:h-52 bg-gray-200">
        <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold">{pkg.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{pkg.subtitle}</p>
        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-sm text-gray-600">{pkg.nights} nights</p>
            <p className="text-teal-600 font-bold">₹ {pkg.price.toLocaleString()}</p>
          </div>
          <div className="flex flex-col items-end">
            <Link to={`/booking?id=${pkg.id}`} className="bg-teal-600 text-white px-3 py-2 rounded-md text-sm">Book</Link>
            {/* <Link to="/packages" className="text-xs text-gray-500 mt-2">View</Link> */}
            <Link to={`/packages/${pkg.id}`} className="text-xs text-gray-500 mt-2">View</Link>

          </div>
        </div>
      </div>
    </div>
  )
}
