// src/components/cart/Cart.jsx
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, clearCart, getTotalPrice, getTotalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center my-5">
        <h3>🛒 Tu carrito está vacío</h3>
        <Link to="/" className="btn btn-primary mt-3">Ir a comprar</Link>
      </div>
    );
  }

  return (
    <div className="row">
      <div className="col-md-8">
        <div className="bg-white p-4 rounded shadow-sm"> {/* 👈 Fondo blanco y sombra */}
          <h3>Mis productos</h3>
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      </div>
      <div className="col-md-4">
        <div className="card">
          <div className="card-body">
            <h5>Resumen de compra</h5>
            <p>Total productos: {getTotalItems()}</p>
            <h4 className="text-primary">Total: ${getTotalPrice().toFixed(2)}</h4>
            <button className="btn btn-danger w-100 mb-2" onClick={clearCart}>
              Vaciar carrito
            </button>
            <Link to="/checkout" className="btn btn-success w-100">
              Finalizar compra
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;