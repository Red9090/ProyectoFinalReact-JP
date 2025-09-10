// src/containers/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from '../components/context/CartContext';
import NavBar from '../components/layout/NavBar';
import Home from '../pages/Home';
import Category from '../pages/Category';
import Detail from '../pages/Detail';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';

function App() {
  return (
    <CartProvider>
      <BrowserRouter future={{ v7_startTransition: true }}>
        <div className="d-flex flex-column min-vh-100">
          <NavBar />
          <main className="flex-grow-1">
            <div className="container py-4">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/category/:categoryId" element={<Category />} />
                <Route path="/item/:itemId" element={<Detail />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </div>
          </main>
          <footer className="bg-dark text-white py-3">
            <div className="container text-center">
              <small>© 2025 MiEcommerce — Proyecto Final React</small>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;