import React, { useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([
    { id: 1, name: 'Apples', price: 2.99, category: 'Fruits', inCart: false, quantity: 0 },
    { id: 2, name: 'Bananas', price: 1.99, category: 'Fruits', inCart: false, quantity: 0 },
    { id: 3, name: 'Milk', price: 3.49, category: 'Dairy', inCart: false, quantity: 0 },
    { id: 4, name: 'Bread', price: 2.49, category: 'Bakery', inCart: false, quantity: 0 },
    { id: 5, name: 'Eggs', price: 4.99, category: 'Dairy', inCart: false, quantity: 0 },
    { id: 6, name: 'Chicken Breast', price: 8.99, category: 'Meat', inCart: false, quantity: 0 },
    { id: 7, name: 'Rice', price: 5.99, category: 'Grains', inCart: false, quantity: 0 },
    { id: 8, name: 'Tomatoes', price: 3.99, category: 'Vegetables', inCart: false, quantity: 0 },
  ]);

  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    email: ''
  });
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Meat', 'Bakery', 'Grains'];

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    
    setItems(items.map(i => 
      i.id === item.id ? { ...i, inCart: true, quantity: i.quantity + 1 } : i
    ));
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
    setItems(items.map(i => 
      i.id === itemId ? { ...i, inCart: false, quantity: 0 } : i
    ));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCart(cart.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
    
    setItems(items.map(i => 
      i.id === itemId ? { ...i, quantity: newQuantity } : i
    ));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handlePaymentInfoChange = (field, value) => {
    setPaymentInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateOrderNumber = () => {
    return 'ORD-' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 4).toUpperCase();
  };

  const handleCheckout = () => {
    // Simulate payment processing
    const newOrderNumber = generateOrderNumber();
    setOrderNumber(newOrderNumber);
    
    // Simulate API call delay
    setTimeout(() => {
      setOrderComplete(true);
      setShowCheckout(false);
      setCart([]);
      setItems(items.map(item => ({ ...item, inCart: false, quantity: 0 })));
    }, 2000);
  };

  const resetToShopping = () => {
    setOrderComplete(false);
    setOrderNumber('');
    setPaymentInfo({
      cardNumber: '',
      cardHolder: '',
      expiryDate: '',
      cvv: '',
      email: ''
    });
    setShowCart(false);
    setShowCheckout(false);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🛒 Grocery Shopping App</h1>
        <div className="header-controls">
          <button 
            className="cart-button"
            onClick={() => setShowCart(!showCart)}
          >
            🛒 Cart ({cartItemCount})
          </button>
        </div>
      </header>

      <main className="app-main">
        {orderComplete ? (
          <div className="order-complete-section">
            <div className="order-success">
              <div className="success-icon">✅</div>
              <h2>Order Complete!</h2>
              <p className="order-number">Order Number: {orderNumber}</p>
              <p className="order-message">
                Thank you for your purchase! Your order has been successfully placed.
                You will receive a confirmation email shortly.
              </p>
              <div className="order-actions">
                <button onClick={resetToShopping} className="continue-shopping-btn">
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        ) : showCheckout ? (
          <div className="checkout-section">
            <h2>Checkout</h2>
            <div className="checkout-container">
              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="checkout-items">
                  {cart.map(item => (
                    <div key={item.id} className="checkout-item">
                      <span className="checkout-item-name">{item.name}</span>
                      <span className="checkout-item-quantity">x{item.quantity}</span>
                      <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="checkout-total">
                  <strong>Total: ${getTotalPrice().toFixed(2)}</strong>
                </div>
              </div>
              
              <div className="payment-form">
                <h3>Payment Information</h3>
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => handlePaymentInfoChange('cardNumber', e.target.value)}
                    maxLength="19"
                  />
                </div>
                <div className="form-group">
                  <label>Card Holder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={paymentInfo.cardHolder}
                    onChange={(e) => handlePaymentInfoChange('cardHolder', e.target.value)}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={paymentInfo.expiryDate}
                      onChange={(e) => handlePaymentInfoChange('expiryDate', e.target.value)}
                      maxLength="5"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={paymentInfo.cvv}
                      onChange={(e) => handlePaymentInfoChange('cvv', e.target.value)}
                      maxLength="4"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={paymentInfo.email}
                    onChange={(e) => handlePaymentInfoChange('email', e.target.value)}
                  />
                </div>
                <div className="checkout-actions">
                  <button 
                    onClick={() => setShowCheckout(false)}
                    className="back-to-cart-btn"
                  >
                    Back to Cart
                  </button>
                  <button 
                    onClick={handleCheckout}
                    className="process-payment-btn"
                    disabled={!paymentInfo.cardNumber || !paymentInfo.cardHolder || !paymentInfo.expiryDate || !paymentInfo.cvv || !paymentInfo.email}
                  >
                    Process Payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : !showCart ? (
          <div className="shopping-section">
            <div className="filters">
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="items-grid">
              {filteredItems.map(item => (
                <div key={item.id} className="item-card">
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p className="item-category">{item.category}</p>
                    <p className="item-price">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="item-actions">
                    {item.inCart ? (
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="quantity-btn"
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="quantity-btn"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => addToCart(item)}
                        className="add-to-cart-btn"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="cart-section">
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty</p>
                <button 
                  onClick={() => setShowCart(false)}
                  className="continue-shopping-btn"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p className="cart-item-category">{item.category}</p>
                        <p className="cart-item-price">${item.price.toFixed(2)} each</p>
                      </div>
                      <div className="cart-item-controls">
                        <div className="quantity-controls">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="quantity-btn"
                          >
                            -
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="quantity-btn"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="remove-btn"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="cart-item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div className="total">
                    <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
                  </div>
                  <div className="cart-actions">
                    <button 
                      onClick={() => setShowCart(false)}
                      className="continue-shopping-btn"
                    >
                      Continue Shopping
                    </button>
                    <button 
                      onClick={() => setShowCheckout(true)}
                      className="checkout-btn"
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
