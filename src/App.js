import './App.css';
import Header from './components/Header';
import Main from './components/views/Main';
import Doctors from './components/views/Doctors';
import Instrumental from './components/views/Instrumental';
import Laboratory from './components/views/Laboratory';
import Cart from './components/views/Cart';
import Footer from './components/Footer';
import React, { useState } from 'react';

function App() {
  const [page, setPage] = useState('Main');
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((currentCart) => {
      const alreadyAdded = currentCart.some((cartItem) => cartItem.id === item.id);
      if (alreadyAdded) return currentCart;
      return [...currentCart, item];
    });
  };

  const removeFromCart = (itemId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== itemId));
  };

  let currentPage;
  if (page === 'Doctors') currentPage = <Doctors addToCart={addToCart} />;
  else if (page === 'Laboratory') currentPage = <Laboratory addToCart={addToCart} />;
  else if (page === 'Instrumental') currentPage = <Instrumental addToCart={addToCart} />;
  else if (page === 'Cart') currentPage = <Cart cart={cart} removeFromCart={removeFromCart} />;
  else currentPage = <Main setPage={setPage} />;

  return (
    <div className="App">
      <Header setPage={setPage} cartCount={cart.length} />
      {currentPage}
      <Footer />
    </div>
  );
}

export default App;
