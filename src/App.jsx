import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './Clyra.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Features from './components/Features';
import Footer from './components/Footer';
import Cart from './components/Cart';
import PaymentPage from './components/PaymentPage';

function HomePage({ addToCart, getCartCount, showCart, setShowCart, cartItems, updateQuantity, removeFromCart, getSubtotal, handleCheckout }) {
  return (
    <>
      <Header cartCount={getCartCount()} onCartClick={() => setShowCart(true)} />
      <Hero />
      <Categories />
      <Products onAddToCart={addToCart} />
      <About />
      <Contact />
      <Features />
      <Footer />

      {showCart && (
        <Cart
          cartItems={cartItems}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          subtotal={getSubtotal()}
          onCheckout={handleCheckout}
          isEmpty={cartItems.length === 0}
        />
      )}
    </>
  );
}

function AppWrapper() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedRental, setSelectedRental] = useState(null);
  const navigate = useNavigate();

  const addToCart = (product) => {
    if (product && product.rent) {
      setSelectedRental(product);
      navigate('/payment');
      return;
    }

    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const num = String(item.buyPrice || item.price || '').replace(/[^\d]/g, '');
      const price = num ? parseInt(num, 10) : 0;
      return total + (price * item.quantity);
    }, 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const rentalLike = {
      id: 'CART_CHECKOUT',
      title: 'Cart Checkout',
      image: cartItems[0]?.image || '',
      rentPerDay: 0,
      days: 1,
      totalAmount: getSubtotal()
    };

    setSelectedRental(rentalLike);
    setShowCart(false);
    navigate('/payment');
  };

  const handlePaymentComplete = (result) => {
    if (result && result.status === 'success') {
      alert('Payment successful. Order: ' + result.orderId);
      setCartItems([]);
      setSelectedRental(null);
      navigate('/');
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            addToCart={addToCart}
            getCartCount={getCartCount}
            showCart={showCart}
            setShowCart={setShowCart}
            cartItems={cartItems}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
            getSubtotal={getSubtotal}
            handleCheckout={handleCheckout}
          />
        }
      />
      <Route
        path="/payment"
        element={
          <PaymentPage
            rental={selectedRental}
            onBack={() => navigate('/')}
            onComplete={handlePaymentComplete}
          />
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}