// src/containers/ItemListContainer.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import db from '../firebase/firebaseConfig';
import ItemList from '../components/item/ItemList';

const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    const productsRef = collection(db, 'products');
    const q = categoryId ? query(productsRef, where('category', '==', categoryId)) : productsRef;

    getDocs(q)
      .then(snapshot => {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(docs);
      })
      .catch(error => console.error("Error fetching products:", error))
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <div className="loading">Cargando productos...</div>;
  if (products.length === 0) return <div className="empty-message">No hay productos disponibles.</div>;

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center">
        {categoryId ? `Categoría: ${categoryId}` : 'Todos los productos'}
      </h2>
      <ItemList products={products} />
    </div>
  );
};

export default ItemListContainer;