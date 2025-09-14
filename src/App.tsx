
import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">StockSage India</h1>
        <p className="text-center text-gray-600 mb-4">
          Track and improve your Indian stock market investments.
        </p>
        <div className="flex flex-col gap-4">
          <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">Login</button>
          <button className="bg-gray-200 text-blue-700 py-2 rounded hover:bg-gray-300 transition">Sign Up</button>
        </div>
      </div>
      <footer className="mt-8 text-gray-400 text-xs">&copy; {new Date().getFullYear()} StockSage India</footer>
    </div>
  );
}

export default App;
