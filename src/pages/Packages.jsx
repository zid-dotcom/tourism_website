import React from "react";
import packages from "../data/packages";
import PackageCard from "../components/PackageCard";

export default function Packages(){
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4">All Packages</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {packages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}
      </div>
    </div>
  )
}
