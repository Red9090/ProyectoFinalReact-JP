import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeItem } = useCart();

  return (
    <div className="card mb-3">
      <div className="row g-0">
        <div className="col-md-2">
          <img src={item.image} className="img-fluid rounded-start h-100" alt={item.name} style={{ objectFit: 'cover' }} />
        </div>
        <div className="col-md-10">
          <div className="card-body d-flex justify-content-between align-items-center">
            <div>
              <h5 className="card-title">{item.name}</h5>
              <p className="card-text">${item.price.toFixed(2)} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button className="btn btn-outline-danger" onClick={() => removeItem(item.id)}>Eliminar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;