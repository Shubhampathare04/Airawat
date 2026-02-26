import React, { useState } from "react";
import { motion } from "framer-motion";
import { Routes, Route, Link } from "react-router-dom";
import truckImage from "./assets/truck.jpg";

import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  const [open, setOpen] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
  });

  const [consignments, setConsignments] = useState([
    {
      pickup: "",
      drop: "",
      weight: "",
      dimensions: "",
    },
  ]);

  const addConsignment = () => {
    setConsignments([
      ...consignments,
      { pickup: "", drop: "", weight: "", dimensions: "" },
    ]);
  };

  const handleConsignmentChange = (index, field, value) => {
    const updated = [...consignments];
    updated[index][field] = value;
    setConsignments(updated);
  };

  const handleCustomerChange = (field, value) => {
    setCustomer({ ...customer, [field]: value });
  };

  return (
    <div className="bg-slate-950 text-white font-sans min-h-screen flex flex-col">

      {/* NAVBAR */}
      <nav className="bg-slate-900 p-4 flex justify-between items-center sticky top-0 z-50 shadow-lg">
        <h1 className="text-xl font-bold text-yellow-400">
          Airawat Parivahan India Pvt Ltd
          <sup className="text-xs ml-1">TM</sup>
        </h1>

        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-yellow-400">Home</Link>
          <Link to="/about" className="hover:text-yellow-400">About</Link>
          <Link to="/services" className="hover:text-yellow-400">Services</Link>
          <Link to="/contact" className="hover:text-yellow-400">Contact</Link>

          <a
            href="https://wa.me/919730680219"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition"
          >
            WhatsApp
          </a>
        </div>
      </nav>

      {/* ROUTES */}
      <div className="flex-grow">
        <Routes>

          {/* HOME */}
          <Route path="/" element={
            <>
              <section
                className="relative h-screen flex items-center justify-center text-center"
                style={{
                  backgroundImage: `url(${truckImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-70"></div>

                <div className="relative z-10 max-w-4xl px-6">
                  <motion.h1
                    initial={{ opacity: 0, y: -60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-5xl md:text-7xl font-extrabold text-yellow-400 mb-6"
                  >
                    Powering Indian Logistics
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-lg md:text-2xl mb-8"
                  >
                    <span className="font-extrabold text-yellow-400">
                      ROADWAYS • AIRWAYS • MATERIAL HANDLING EQUIPMENT
                    </span>
                    <br />
                    <span className="font-bold text-white">
                      Safe • Secure • On Time Delivery — Every Time
                    </span>
                  </motion.p>

                  <motion.button
                    onClick={() => setOpen(true)}
                    whileHover={{ scale: 1.05 }}
                    className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-bold"
                  >
                    Get a Quote
                  </motion.button>
                </div>
              </section>

              {open && (
  <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-[9999] p-4 overflow-y-auto">
    <div className="bg-slate-900 w-full max-w-3xl rounded-xl p-8 shadow-2xl">

      <h2 className="text-2xl font-bold text-yellow-400 mb-6">
        Request Transport Quote
      </h2>

      {/* CUSTOMER DETAILS */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          placeholder="Full Name"
          value={customer.name}
          onChange={(e) => handleCustomerChange("name", e.target.value)}
          className="p-3 rounded bg-slate-800 border border-gray-600"
        />

        <input
          type="text"
          placeholder="Company Name"
          value={customer.company}
          onChange={(e) => handleCustomerChange("company", e.target.value)}
          className="p-3 rounded bg-slate-800 border border-gray-600"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={customer.phone}
          onChange={(e) => handleCustomerChange("phone", e.target.value)}
          className="p-3 rounded bg-slate-800 border border-gray-600"
        />

        <input
          type="email"
          placeholder="Email"
          value={customer.email}
          onChange={(e) => handleCustomerChange("email", e.target.value)}
          className="p-3 rounded bg-slate-800 border border-gray-600"
        />
      </div>

      {/* CONSIGNMENTS */}
      {consignments.map((item, index) => (
        <div key={index} className="mb-6 border-t border-gray-700 pt-4">

          <h3 className="text-yellow-400 font-semibold mb-3">
            Consignment {index + 1}
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Pickup Location"
              value={item.pickup}
              onChange={(e) =>
                handleConsignmentChange(index, "pickup", e.target.value)
              }
              className="p-3 rounded bg-slate-800 border border-gray-600"
            />

            <input
              type="text"
              placeholder="Drop Location"
              value={item.drop}
              onChange={(e) =>
                handleConsignmentChange(index, "drop", e.target.value)
              }
              className="p-3 rounded bg-slate-800 border border-gray-600"
            />

            <input
              type="text"
              placeholder="Weight (KG)"
              value={item.weight}
              onChange={(e) =>
                handleConsignmentChange(index, "weight", e.target.value)
              }
              className="p-3 rounded bg-slate-800 border border-gray-600"
            />

            <input
              type="text"
              placeholder="Dimensions (L×W×H)"
              value={item.dimensions}
              onChange={(e) =>
                handleConsignmentChange(index, "dimensions", e.target.value)
              }
              className="p-3 rounded bg-slate-800 border border-gray-600"
            />
          </div>
        </div>
      ))}

      {/* ADD CONSIGNMENT BUTTON */}
      <button
        onClick={addConsignment}
        className="mb-6 bg-yellow-400 text-black px-4 py-2 rounded font-semibold hover:scale-105 transition"
      >
        + Add Another Consignment
      </button>

      {/* ACTION BUTTONS */}
      <div className="flex justify-between">
        <button
          onClick={() => setOpen(false)}
          className="bg-gray-600 px-6 py-2 rounded"
        >
          Close
        </button>

        <button
          onClick={() => {
            console.log({ customer, consignments });
            alert("Quote Submitted Successfully!");
            setOpen(false);
          }}
          className="bg-yellow-400 text-black px-6 py-2 rounded font-bold"
        >
          Submit Quote
        </button>
      </div>

    </div>
  </div>
)}
            </>
          } />

          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

        </Routes>
      </div>

      {/* FOOTER */}
      <footer className="bg-black text-center p-6 text-gray-400">
        © {new Date().getFullYear()} Airawat Parivahan India Private Limited™.
        All Rights Reserved.
      </footer>

    </div>
  );
}

export default App;