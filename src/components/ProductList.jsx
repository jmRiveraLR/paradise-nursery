import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../store/CartSlice';

const plantsData = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", price: 25, image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=400" },
      { name: "Spider Plant", price: 18, image: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?q=80&w=400" },
      { name: "Peace Lily", price: 30, image: "https://images.unsplash.com/photo-1597055181300-e3633a207518?q=80&w=400" },
      { name: "Boston Fern", price: 22, image: "https://images.unsplash.com/photo-1512428813833-df70f77a6236?q=80&w=400" },
      { name: "English Ivy", price: 15, image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?q=80&w=400" },
      { name: "Aloe Vera", price: 16, image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=400" }
    ]
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      { name: "ZZ Plant", price: 28, image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=400" },
      { name: "Pothos", price: 14, image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=400" },
      { name: "Cast Iron Plant", price: 35, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=400" },
      { name: "Jade Plant", price: 19, image: "https://images.unsplash.com/photo-1598880940375-4a0ee78c5c4f?q=80&w=400" },
      { name: "Chinese Evergreen", price: 24, image: "https://images.unsplash.com/photo-1617953141905-b27fb1f17d88?q=80&w=400" },
      { name: "Succulent Mix", price: 12, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400" }
    ]
  },
  {
    category: "Aromatic & Fragrant Plants",
    plants: [
      { name: "Lavender", price: 20, image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=400" },
      { name: "Rosemary", price: 15, image: "https://images.unsplash.com/photo-1515536765-9b2a70c4b333?q=80&w=400" },
      { name: "Mint", price: 10, image: "https://images.unsplash.com/photo-1603013651139-4ab44a2df85e?q=80&w=400" },
      { name: "Jasmine", price: 26, image: "https://images.unsplash.com/photo-1508885368104-a387c97a5f7e?q=80&w=400" },
      { name: "Lemon Balm", price: 14, image: "https://images.unsplash.com/photo-1569431062085-f6ca46e01a91?q=80&w=400" },
      { name: "Eucalyptus", price: 32, image: "https://images.unsplash.com/photo-1551893478-d726eaf0442c?q=80&w=400" }
    ]
  }
];

function ProductList({ onNavigateToCart, onNavigateHome }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  
  // Calculate running total item count for the dynamic navbar badge
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem({
      name: plant.name,
      image: plant.image,
      cost: plant.price
    }));
  };

  return (
    <div>
      {/* Dynamic Navbar */}
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <div className="nav-links">
          <button onClick={onNavigateHome}>Home</button>
          <button style={{ color: '#a3e635' }}>Plants</button>
          <button className="cart-icon-container" onClick={onNavigateToCart}>
            🛒 Cart <span className="cart-badge">{totalItemCount}</span>
          </button>
        </div>
      </nav>

      {/* Main Catalog Layout */}
      <div className="product-listing-container">
        {plantsData.map((catGroup, idx) => (
          <div key={idx} className="category-section">
            <h2>{catGroup.category}</h2>
            <div className="product-grid">
              {catGroup.plants.map((plant, pIdx) => {
                const isAlreadyInCart = cartItems.some(item => item.name === plant.name);
                return (
                  <div key={pIdx} className="product-card">
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="product-price">${plant.price}</p>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAlreadyInCart}
                    >
                      {isAlreadyInCart ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;