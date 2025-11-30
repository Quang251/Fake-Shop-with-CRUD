import React from 'react';
import { ShoppingCart, Edit, Trash2 } from 'lucide-react';

const ProductCard = ({ product, role, onAddToCart, onEdit, onDelete }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
    <div className="relative h-48 bg-gray-100">
      <img 
        src={product.image || "https://placehold.co/300"} 
        alt={product.name}
        className="w-full h-full object-cover"
        onError={(e) => e.target.src = "https://placehold.co/300?text=No+Image"}
      />
      {role === 'admin' && (
        <div className="absolute top-2 right-2 flex gap-1 bg-white/90 p-1 rounded shadow">
          <button onClick={() => onEdit(product)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit size={14} /></button>
          <button onClick={() => onDelete(product.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
        </div>
      )}
    </div>
    <div className="p-3">
      <h3 className="font-medium text-gray-800 line-clamp-2 h-10 text-sm mb-2">{product.name}</h3>
      <div className="flex justify-between items-end">
        <div className="text-orange-600 font-bold">₫{new Intl.NumberFormat('vi-VN').format(product.price)}</div>
        {role === 'user' && (
          <button onClick={() => onAddToCart(product)} className="bg-orange-50 text-orange-600 border border-orange-200 p-1.5 rounded hover:bg-orange-100">
            <ShoppingCart size={16} />
          </button>
        )}
      </div>
    </div>
  </div>
);

export default ProductCard;