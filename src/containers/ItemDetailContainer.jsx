// src/containers/ItemDetailContainer.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import db from '../firebase/firebaseConfig';
import { useCart } from '../components/context/CartContext';

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [showCounter, setShowCounter] = useState(true);
  const { itemId } = useParams();
  const { addItem, isInCart } = useCart();

  useEffect(() => {
    setLoading(true);
    const docRef = doc(db, 'products', itemId);

    getDoc(docRef)
      .then(docSnapshot => {
        if (docSnapshot.exists()) {
          const productData = { id: docSnapshot.id, ...docSnapshot.data() };
          console.log("Producto cargado:", productData); // ← Para depurar
          setProduct(productData);
        } else {
          setProduct(null);
        }
      })
      .catch(error => console.error("Error fetching product:", error))
      .finally(() => setLoading(false));
  }, [itemId]);

  const handleAdd = () => {
    addItem(product, quantity);
    setShowCounter(false);
  };

  if (loading) return <div className="text-center mt-5">Cargando producto...</div>;
  if (!product) return <div className="text-center mt-5">Producto no encontrado.</div>;

  return (
    <div className="row">
      <div className="col-md-6">
        <img
          src={product.image || "/images/placeholder.jpg"}
          className="img-fluid rounded shadow"
          alt={product.name}
          onError={(e) => {
            e.target.src = "/images/placeholder.jpg";
            console.error("Error al cargar imagen:", product.image);
          }}
        />
      </div>
      <div className="col-md-6 d-flex flex-column justify-content-center">
        <h2>{product.name}</h2>
        <p className="lead text-primary">${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <p className="text-muted">Stock disponible: {product.stock}</p>

        {product.stock === 0 ? (
          <p className="text-danger fw-bold">❌ Producto sin stock</p>
        ) : showCounter ? (
          <div className="d-flex align-items-center mb-3">
            <button
              className="btn btn-outline-secondary"
              onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="mx-3 fw-bold fs-4">{quantity}</span>
            <button
              className="btn btn-outline-secondary"
              onClick={() => quantity < product.stock && setQuantity(quantity + 1)}
              disabled={quantity >= product.stock}
            >
              +
            </button>
            <button className="btn btn-primary ms-3" onClick={handleAdd}>
              Agregar al carrito
            </button>
          </div>
        ) : (
          <div>
            <p className="text-success fw-bold">✅ Agregado al carrito</p>
            {isInCart(product.id) && (
              <Link to="/cart" className="btn btn-success me-2">
                Ir al carrito
              </Link>
            )}
          </div>
        )}

        <Link to="/" className="btn btn-outline-secondary mt-3">
          Seguir comprando
        </Link>
      </div>
    </div>
  );
};

export default ItemDetailContainer;