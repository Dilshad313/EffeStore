import React from 'react';

function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between text-gray-500 text-sm">
        <span>© {new Date().getFullYear()} EffeStore. All rights reserved.</span>
        <span>
          Made with <span className="text-red-500">♥</span> by <a href="https://your-portfolio.com" className="text-blue-600 hover:underline">Your Name</a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;