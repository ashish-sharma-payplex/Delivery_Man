'use client';

import { useState } from 'react';

export function RegistrationForm() {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');

  const handleGetOtp = () => {
    // Placeholder for OTP logic
    alert(`OTP requested for phone number: ${phone}`);
  };

  return (
    <section className="max-w-md mx-auto p-6 bg-white dark:bg-swiggy-dark rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-swiggy-dark dark:text-white text-center">
        Registration Form
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGetOtp();
        }}
        className="space-y-4"
      >
        <div>
          <label htmlFor="name" className="block mb-1 font-medium text-swiggy-dark dark:text-white">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-2 border border-swiggy-gray rounded-md focus:outline-none focus:ring-2 focus:ring-swiggy-orange dark:bg-swiggy-dark dark:border-swiggy-gray dark:text-white"
            required
          />
        </div>

        <div>
          <label htmlFor="location" className="block mb-1 font-medium text-swiggy-dark dark:text-white">
            Location
          </label>
          <input
            id="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your location"
            className="w-full px-4 py-2 border border-swiggy-gray rounded-md focus:outline-none focus:ring-2 focus:ring-swiggy-orange dark:bg-swiggy-dark dark:border-swiggy-gray dark:text-white"
            required
          />
        </div>

        <div>
          <label htmlFor="phone" className="block mb-1 font-medium text-swiggy-dark dark:text-white">
            Your Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            className="w-full px-4 py-2 border border-swiggy-gray rounded-md focus:outline-none focus:ring-2 focus:ring-swiggy-orange dark:bg-swiggy-dark dark:border-swiggy-gray dark:text-white"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-swiggy-orange text-white py-3 rounded-md font-semibold hover:bg-swiggy-orange/90 transition-colors"
        >
          Get OTP
        </button>
      </form>
    </section>
  );
}
