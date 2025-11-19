import React from "react";
import { useParams } from "react-router-dom";
import packagesData from "../data/packages";

export default function PackageDetails() {
  const { id } = useParams();

  const pkg = packagesData.find((p) => p.id === id);

  if (!pkg) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-700">
          Package not found
        </h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 flex justify-center">
      <div className="max-w-3xl w-full bg-white shadow-md rounded-xl overflow-hidden">

        {/* Image */}
        <div className="h-56 bg-gray-200">
          <img
            src={pkg.img}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6">
          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-800">{pkg.title}</h1>
          <p className="text-gray-500 mt-1 text-sm">{pkg.subtitle}</p>

          {/* Description */}
          <div className="mt-5">
            <h3 className="text-lg font-semibold text-gray-800">
              Package Details
            </h3>
            <p className="mt-2 text-gray-700 leading-relaxed text-sm">
              {pkg.description}
            </p>
          </div>

          {/* Price + Nights */}
          <div className="mt-5 flex items-center justify-between bg-gray-50 p-4 rounded-lg border">
            <div>
              <p className="text-sm text-gray-600">Price</p>
              <p className="text-teal-600 text-xl font-bold">
                ₹ {pkg.price.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Duration</p>
              <p className="text-gray-800 font-semibold">{pkg.nights} nights</p>
            </div>
          </div>

          {/* Book Button */}
          <div className="mt-6 flex justify-end">
            <a
              href={`/booking?id=${pkg.id}`}
              className="bg-teal-600 text-white px-5 py-2 rounded-md text-sm shadow hover:bg-teal-700"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
