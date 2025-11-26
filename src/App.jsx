
import React, { useState } from 'react';
import './App.css';
import ProductCard from './components/ProductCard.jsx';

// Sample product data
const initialProducts = [
  {
    id: 1,
    name: 'React Sticker',
    price: 4.99,
    image: './src/assets/react.svg',
    category: 'Stickers',
  },
  {
    id: 2,
    name: 'JS T-shirt',
    price: 19.99,
    image: 'https://placehold.co/250x150?text=JS+T-shirt',
    category: 'Clothing',
  },
  {
    id: 3,
    name: 'Node Mug',
    price: 12.5,
    image: 'https://placehold.co/250x150?text=Node+Mug',
    category: 'Mugs',
  },
  {
    id: 4,
    name: 'CSS Socks',
    price: 7.5,
    image: 'https://placehold.co/250x150?text=CSS+Socks',
    category: 'Clothing',
  },
];

function App() {

  const [products] = useState(initialProducts);
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <>
      <h1>Product Gallary</h1>
      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`category-btn${selectedCategory === cat ? ' selected' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div>
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            isFavorite={favorites.includes(product.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
        {filteredProducts.length === 0 && (
          <p className="no-products">No products in this category.</p>
        )}
      </div>
    </>
  );
}

export default App;
