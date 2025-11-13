import React from 'react'

export default function Navbar({ query, onSearch }) {
  return (
    <header className="bg-white border-b">
      <div className="app-container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="w-6 h-6 text-gray-800"
          >
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          <span className="text-lg font-bold">Web3 Shopping Cart</span>
        </div>

        <div className="w-80">
          <label className="relative block">
            <input
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full border border-gray-200 bg-white rounded-full px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          </label>
        </div>
      </div>
    </header>
  )
}
