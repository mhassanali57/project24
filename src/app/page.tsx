"use client";

import React from "react";

const Page: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-yellow-50 text-gray-900 font-sans">
      {/* 🔹 Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h2 className="text-2xl font-extrabold text-pink-600 tracking-wide">
            CardMart
          </h2>
          <ul className="flex space-x-8 text-gray-700 font-medium">
            <li className="hover:text-pink-600 cursor-pointer transition">Home</li>
            <li className="hover:text-pink-600 cursor-pointer transition">Shop</li>
            <li className="hover:text-pink-600 cursor-pointer transition">About</li>
            <li className="hover:text-pink-600 cursor-pointer transition">Contact</li>
          </ul>
        </div>
      </nav>

      {/* 🔹 Hero Section */}
      <section className="text-center py-24 bg-gradient-to-r from-pink-500 via-red-400 to-yellow-400 text-white">
        <h1 className="text-6xl font-extrabold drop-shadow-lg mb-6">
          Beautiful Greeting Cards ✨
        </h1>
        <p className="text-xl max-w-2xl mx-auto mb-10">
          Discover and buy elegant Eid, Birthday, and Celebration cards.  
          Perfect for every occasion and every loved one.
        </p>
        <button className="bg-white text-pink-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:bg-gray-100 transition">
          Shop Now
        </button>
      </section>

      {/* 🔹 Shop Section */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Our Bestselling Cards
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition">
            <img
              src="/eid-card.jpg"
              alt="Eid Card"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-800">Eid Mubarak Card</h3>
              <p className="text-gray-600 mt-2">Celebrate Eid with elegance.</p>
              <p className="text-pink-600 font-semibold mt-3">$5.99</p>
              <button className="mt-4 bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition">
                Buy Now
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition">
            <img
              src="/birthday-card.jpg"
              alt="Birthday Card"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-800">Birthday Card</h3>
              <p className="text-gray-600 mt-2">Wish them a special day 🎉</p>
              <p className="text-pink-600 font-semibold mt-3">$4.99</p>
              <button className="mt-4 bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition">
                Buy Now
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition">
            <img
              src="/greeting-card.jpg"
              alt="Greeting Card"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-800">Greeting Card</h3>
              <p className="text-gray-600 mt-2">Perfect for any occasion.</p>
              <p className="text-pink-600 font-semibold mt-3">$3.49</p>
              <button className="mt-4 bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 Footer */}
      <footer className="bg-pink-600 text-white py-10 text-center">
        <p>&copy; 2025 CardMart. All rights reserved.</p>
        <p className="mt-2 text-pink-200">
          Designed with ❤️ for celebrations
        </p>
      </footer>
    </div>
  );
};

export default Page;
