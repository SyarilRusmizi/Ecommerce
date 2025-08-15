import React from 'react';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';

const ProductCard = ({ product }) => {
  const { dispatch } = useApp();

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="product-card bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="p-8 text-center">
        <div className="text-6xl mb-4">{product.image}</div>
        <h4 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{product.name}</h4>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">${product.price}</span>
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition duration-300 font-medium hover:scale-105 transform"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductGrid = () => {
  return (
    <section id="products" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Featured Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;