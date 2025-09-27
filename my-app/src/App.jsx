import React, { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    service: "Washing & Ironing",
  });

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit → WhatsApp link
  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Laundry Pickup Request 👕
Name: ${form.name}
Phone: ${form.phone}
Address: ${form.address}
Date: ${form.date}
Service: ${form.service}`;

    // Replace with your shop's WhatsApp number
    const whatsappUrl = `https://wa.me/918433298342?text=${encodeURIComponent(msg)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-blue-600 text-white p-6 text-center">
        <h1 className="text-3xl font-bold">Fresh & Clean Laundry</h1>
        <p className="mt-2 text-lg">Fast, Affordable & Reliable Laundry Service in Aligarh</p>
        <div className="mt-4 flex justify-center gap-4">
          <a href="tel:8433298342" className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium shadow">
            📞 Call Now
          </a>
          <a href="https://wa.me/918433298342" target="_blank" rel="noopener noreferrer" 
             className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium shadow">
            💬 WhatsApp Us
          </a>
        </div>
      </header>

      {/* About Us */}
      <section className="p-8 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">About Us</h2>
        <p>
          We are a trusted neighborhood laundry shop in Aligarh with 10+ years of 
          experience. Our mission is to give you clean, fresh clothes without hassle. 
          From daily washing to premium dry cleaning, we take care of your garments 
          like our own.
        </p>
      </section>

      {/* Services */}
      <section className="bg-white p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-4 shadow rounded-lg">👕 Washing & Folding</div>
          <div className="p-4 shadow rounded-lg">👔 Ironing / Pressing</div>
          <div className="p-4 shadow rounded-lg">🧥 Dry Cleaning</div>
          <div className="p-4 shadow rounded-lg">🛏️ Bedsheets & Curtains</div>
          <div className="p-4 shadow rounded-lg">🚚 Pickup & Delivery</div>
        </div>
      </section>

      {/* Pickup Request Form */}
      <section className="p-8 bg-gray-100">
        <h2 className="text-2xl font-bold text-center mb-6">Book a Pickup</h2>
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <textarea
            name="address"
            placeholder="Pickup Address"
            value={form.address}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="2"
            required
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option>Washing & Ironing</option>
            <option>Only Washing</option>
            <option>Only Ironing</option>
            <option>Dry Cleaning</option>
            <option>Bedsheets & Curtains</option>
          </select>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700"
          >
            🚚 Send Pickup Request
          </button>
        </form>
      </section>

      {/* Contact */}
      <section className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p>📍 Near City Market, Aligarh, Uttar Pradesh</p>
        <p>📞 8433298342</p>
        <p>💬 WhatsApp: <a href="https://wa.me/8958084765" className="text-blue-600 underline">Chat Now</a></p>
        <p>⏰ Timings: 9 AM – 9 PM (All Days)</p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center p-4">
        © 2025 Fresh & Clean Laundry. All Rights Reserved.
      </footer>
    </div>
  );
}
