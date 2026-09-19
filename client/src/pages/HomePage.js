import React, { useState, useEffect } from 'react';
import axios from 'axios';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [notes, setNotes] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const url = selectedCategory 
        ? `/api/products/category/${selectedCategory}`
        : '/api/products';
      const response = await axios.get(url);
      setProducts(response.data);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.coffee_product_id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.coffee_product_id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        coffee_product_id: product.id,
        quantity: 1,
        name: product.name,
        price: product.price
      }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.coffee_product_id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.coffee_product_id === productId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      setError('Cart is empty');
      return;
    }

    setOrdering(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('/api/orders', {
        items: cart.map(item => ({
          coffee_product_id: item.coffee_product_id,
          quantity: item.quantity
        })),
        notes
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess('Order placed successfully!');
      setCart([]);
      setNotes('');
      setShowCart(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to place order');
    } finally {
      setOrdering(false);
    }
  };

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', color: '#6F4E37' }}>Welcome to Our Coffee Shop</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div style={{ marginBottom: '2rem' }}>
        <h3>Filter by Category</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setSelectedCategory('')}
            style={{ backgroundColor: selectedCategory === '' ? '#6F4E37' : '#ccc', color: selectedCategory === '' ? 'white' : 'black' }}
          >
            All Products
          </button>
          <button onClick={() => setSelectedCategory('espresso')} style={{ backgroundColor: selectedCategory === 'espresso' ? '#6F4E37' : '#ccc', color: selectedCategory === 'espresso' ? 'white' : 'black' }}>Espresso</button>
          <button onClick={() => setSelectedCategory('latte')} style={{ backgroundColor: selectedCategory === 'latte' ? '#6F4E37' : '#ccc', color: selectedCategory === 'latte' ? 'white' : 'black' }}>Latte</button>
          <button onClick={() => setSelectedCategory('cappuccino')} style={{ backgroundColor: selectedCategory === 'cappuccino' ? '#6F4E37' : '#ccc', color: selectedCategory === 'cappuccino' ? 'white' : 'black' }}>Cappuccino</button>
          <button onClick={() => setSelectedCategory('cold_brew')} style={{ backgroundColor: selectedCategory === 'cold_brew' ? '#6F4E37' : '#ccc', color: selectedCategory === 'cold_brew' ? 'white' : 'black' }}>Cold Brew</button>
        </div>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">☕</div>
              <div className="product-info">
                <div className="product-name">{product.name}</div>
                <span className="product-category">{product.category}</span>
                <div className="product-price">${product.price}</div>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '1rem' }}>{product.description}</p>
                <button onClick={() => addToCart(product)} style={{ width: '100%' }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cart Button */}
      <button 
        onClick={() => setShowCart(!showCart)}
        style={{ 
          position: 'fixed', 
          bottom: '2rem', 
          right: '2rem', 
          padding: '1rem 2rem',
          borderRadius: '50px',
          fontSize: '18px',
          backgroundColor: '#d4a373'
        }}
      >
        🛒 Cart ({cart.length})
      </button>

      {/* Cart Modal */}
      {showCart && (
        <div style={{
          position: 'fixed',
          right: '2rem',
          bottom: '6rem',
          width: '400px',
          background: 'white',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          padding: '1.5rem',
          maxHeight: '600px',
          overflowY: 'auto'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#6F4E37' }}>Shopping Cart</h3>
          
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.coffee_product_id} style={{ borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>{item.name}</span>
                    <button onClick={() => removeFromCart(item.coffee_product_id)} style={{ background: 'red', padding: '0.25rem 0.5rem' }}>Remove</button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button onClick={() => updateQuantity(item.coffee_product_id, item.quantity - 1)} style={{ padding: '0.25rem 0.75rem' }}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.coffee_product_id, item.quantity + 1)} style={{ padding: '0.25rem 0.75rem' }}>+</button>
                    <span style={{ marginLeft: 'auto' }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
              
              <div style={{ marginTop: '1rem' }}>
                <label>Add Notes (Optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  style={{ marginBottom: '1rem', height: '60px' }}
                  placeholder="E.g., extra hot, no sugar..."
                />
              </div>

              <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'right' }}>
                Total: ${getTotalPrice()}
              </div>

              <button 
                onClick={placeOrder}
                disabled={ordering}
                style={{ width: '100%', fontSize: '16px' }}
              >
                {ordering ? 'Placing Order...' : 'Place Order'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default HomePage;
