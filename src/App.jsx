import React, { useState } from 'react';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './components/AboutUs';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'products', 'cart'

  return (
    <div className="app-container">
      {/* LANDING PAGE */}
      {currentPage === 'landing' && (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <AboutUs />
            <button className="get-started-btn" onClick={() => setCurrentPage('products')}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {/* PRODUCT LISTING PAGE */}
      {currentPage === 'products' && (
        <ProductList 
          onNavigateToCart={() => setCurrentPage('cart')} 
          onNavigateHome={() => setCurrentPage('landing')}
        />
      )}

      {/* SHOPPING CART PAGE */}
      {currentPage === 'cart' && (
        <CartItem 
          onContinueShopping={() => setCurrentPage('products')} 
          onNavigateHome={() => setCurrentPage('landing')}
        />
      )}
    </div>
  );
}

export default App;