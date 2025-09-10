// src/hooks/useCategories.js
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import db from '../firebase/firebaseConfig';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);
        const products = snapshot.docs.map(doc => doc.data());

        // Extraer categorías únicas y filtrar valores nulos o vacíos
        const uniqueCategories = [...new Set(
          products
            .map(product => product.category)
            .filter(category => category) // Filtra categorías undefined o null
        )];

        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading };
};