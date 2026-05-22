"use client";
import React, { useState } from "react";

export function BackgroundBeamsDemo() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    service: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We'll contact you soon.");
    setFormData({ name: "", email: "", contact: "", address: "", service: "" });
  };

  return (
    <div className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 relative overflow-hidden flex flex-col items-center justify-center border-2 rounded-2xl" style={{ backgroundColor: '#ffdd9a', borderColor: '#000000' }}>
      {/* Decorative Elements */}
      <div className="absolute inset-0 w-full h-full bg-grid-white/[0.02] pointer-events-none" />
      
      <div className="w-full max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-8 p-4 sm:p-6 w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-Michroma mb-3 sm:mb-4" style={{ color: '#6f9eaf' }}>
            Get Your Home Decor!
          </h1>
          <p className="font-Michroma text-base sm:text-lg" style={{ color: '#6f9eaf' }}>
            BOOK your home decor with us and experience the best in class service and quality!
          </p>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mb-8 sm:mb-12">
          
        </div>

        {/* Form Container */}
        <form id="bookingForm" onSubmit={handleSubmit} className="bg-neutral-900/80 backdrop-blur-md border-2 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl w-full" style={{ borderColor: '#000000' }}>
          
          {/* Two Column Grid for Name and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <div>
              <label className="block text-xs sm:text-sm font-Michroma text-neutral-300 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 font-Michroma text-sm rounded-lg border border-neutral-700 bg-neutral-800/50 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                required
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-Michroma text-neutral-300 mb-2">Email ID</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 font-Michroma text-sm rounded-lg border border-neutral-700 bg-neutral-800/50 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                required
              />
            </div>
          </div>

          {/* Two Column Grid for Contact and Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <div>
              <label className="block text-xs sm:text-sm font-Michroma text-neutral-300 mb-2">Contact No</label>
              <input
                type="tel"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 font-Michroma text-sm rounded-lg border border-neutral-700 bg-neutral-800/50 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                required
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-Michroma text-neutral-300 mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 font-Michroma text-sm rounded-lg border border-neutral-700 bg-neutral-800/50 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Full Width Service Selection */}
          <div className="mb-6 sm:mb-8">
            <label className="block text-xs sm:text-sm font-Michroma text-neutral-300 mb-2">Service Required</label>
            <input
              type="text"
              name="service"
              value={formData.service}
              onChange={handleChange}
              placeholder="e.g., Wooden Flooring, Wallpapers, Artificial Grass..."
              className="w-full px-3 sm:px-4 py-2 sm:py-3 font-Michroma text-sm rounded-lg border border-neutral-700 bg-neutral-800/50 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 sm:py-3 px-4 sm:px-6 font-Michroma font-semibold text-white text-sm sm:text-base rounded-lg transition duration-300 transform hover:scale-105 shadow-lg border-2"
            style={{ backgroundColor: '#6f9eaf', borderColor: '#000000' }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#5a7f92'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#6f9eaf'}
          >
            Get Your Home Decor!
          </button>

          <p className="text-center text-neutral-500 text-xs font-Michroma mt-3 sm:mt-4">
            We'll get back to you within 24 hours
          </p>

        </form>
      </div>
    </div>
  );
}











