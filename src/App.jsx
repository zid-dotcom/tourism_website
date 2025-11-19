// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Packages from "./pages/Packages";
// import Booking from "./pages/Booking";
// import Contact from "./pages/Contact";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import HotelDetails from "./pages/HotelDetails";


// export default function App(){
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />
//       <main className="flex-1">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/packages" element={<Packages />} />
//           <Route path="/booking" element={<Booking />} />
//           <Route path="/contact" element={<Contact />} />



//                     {/* Hotels */}
//           <Route path="/hotels/:id" element={<HotelDetails />} />


//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   )
// }



import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Packages from "./pages/Packages";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Hotels from "./pages/Hotels";           // <--- add this
import HotelDetails from "./pages/HotelDetails";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PackageDetails from "./pages/PackageDetails";
import MyBookings from "./pages/MyBookings";


export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/packages/:id" element={<PackageDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />


          <Route path="/hotels" element={<Hotels />} />

          <Route path="/hotels/:id" element={<HotelDetails />} />

          <Route path="*" element={
            <div className="container mx-auto px-4 py-16 text-center">
              <h2 className="text-2xl font-semibold">Page not found</h2>
              <p className="text-gray-600 mt-2">We couldn't find that page.</p>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
