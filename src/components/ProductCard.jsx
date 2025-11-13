import React from 'react'

export default function ProductCard({ product }) {
  return (
    <article className="bg-white rounded-lg border shadow-sm overflow-hidden flex flex-col">
      <div className="p-6 flex-1 flex flex-col">
        <div className="h-56 flex items-center justify-center mb-4">
          <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
        </div>

        <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2">{product.title}</h3>

        <div className="mt-auto">
          <div className="text-gray-600 text-sm mb-3">${Number(product.price).toFixed(2)} USD</div>
          <button className="w-full bg-black text-white py-2 rounded hover:opacity-95">View Details</button>
        </div>
      </div>
    </article>
  )
}
