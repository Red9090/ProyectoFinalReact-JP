const ItemCount = ({ stock, initial, onAdd, quantity, setQuantity }) => {
  const handleIncrement = () => {
    if (quantity < stock) setQuantity(quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <div className="d-flex align-items-center mb-3">
      <button className="btn btn-outline-secondary" onClick={handleDecrement} disabled={quantity <= 1}>-</button>
      <span className="mx-3 fw-bold">{quantity}</span>
      <button className="btn btn-outline-secondary" onClick={handleIncrement} disabled={quantity >= stock}>+</button>
      <button className="btn btn-primary ms-3" onClick={onAdd} disabled={stock === 0}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemCount;