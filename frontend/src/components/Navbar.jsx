import React from 'react';

function Navbar() {
  return (
    <nav className="bg-white shadow sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-600">🛒 EffeStore</span>
        </div>
        <div className="hidden md:flex gap-6">
          <a href="/" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</a>
          <a href="/products" className="text-gray-700 hover:text-blue-600 font-medium transition">Products</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition">About</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition">Contact</a>
        </div>
        <div className="md:hidden">
          {/* For mobile menu, you can add a hamburger icon here */}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;