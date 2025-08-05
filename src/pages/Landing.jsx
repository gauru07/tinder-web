// src/pages/Landing.js

import React from 'react';

function Landing() {
  return (
    // Main container: Centers content on the page with a light gray background
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      
      {/* --- Verification Card --- */}
      <div className="max-w-lg w-full bg-white rounded-xl shadow-2xl p-8 space-y-6">

        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Tailwind is Working! 🚀
          </h1>
          <p className="mt-2 text-md text-gray-600">
            This card is styled with various Tailwind utility classes.
          </p>
        </div>

        {/* Feature Checklist Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-3">Features Being Tested:</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 bg-gray-50 p-4 rounded-lg">
            <li><span className="font-semibold text-green-600">Colors:</span> Background, text, and borders.</li>
            <li><span className="font-semibold text-blue-600">Spacing:</span> Padding (p-8), margins, and space-y.</li>
            <li><span className="font-semibold text-purple-600">Typography:</span> Font sizes and weights.</li>
            <li><span className="font-semibold text-yellow-600">Effects:</span> Shadow (shadow-2xl) and rounded corners.</li>
          </ul>
        </div>
        
        {/* Interactive Button Section */}
        <div>
          <button className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-bold text-lg transition duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Hover and Click Me
          </button>
        </div>

        {/* Responsive Test Section */}
        <div className="mt-6 pt-4 border-t-2 border-dashed border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            This text is always visible.
          </p>
          <p className="hidden md:block font-bold text-red-600 mt-2">
            This text ONLY appears on medium screens and larger.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Landing;
