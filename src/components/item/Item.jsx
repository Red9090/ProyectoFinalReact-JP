// src/components/item/Item.jsx
import { Link } from 'react-router-dom';

const Item = ({ product }) => {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image || "https://via.placeholder.com/300"}
        className="card-img-top"
        alt={product.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-primary fw-bold">${product.price.toFixed(2)}</p>
        <p className="text-muted small">Stock: {product.stock}</p>
        <Link to={`/item/${product.id}`} className="btn btn-primary mt-auto">
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

export default Item;