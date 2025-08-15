import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import AuthModal from './components/AuthModal';
import CheckoutPage from './components/CheckoutPage';
import OrderHistory from './components/OrderHistory';
import Footer from './components/Footer';

function AppContent() {
  const { state } = useApp();
  const { isCheckoutPage, isOrderHistoryPage } = state;

  if (isCheckoutPage) {
    return <CheckoutPage />;
  }

  if (isOrderHistoryPage) {
    return <OrderHistory />;
  }

  return (
    <>
      <Header />
      <Hero />
      <ProductGrid />
      <Footer />
      <Cart />
      <AuthModal />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300">
        <AppContent />
      </div>
    </AppProvider>
  );
}

export default App;