// src/components/layout/NavBar.jsx
import { NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';
import { useCart } from '../context/CartContext';
import { useCategories } from '../../hooks/useCategories';

const NavBar = () => {
  const { getTotalItems } = useCart();
  const { categories, loading } = useCategories();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">MiEcommerce</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Inicio</NavLink>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                Categorías
              </a>
              <ul className="dropdown-menu">
                {loading ? (
                  <li><span className="dropdown-item">Cargando...</span></li>
                ) : categories.length === 0 ? (
                  <li><span className="dropdown-item">Sin categorías</span></li>
                ) : (
                  categories.map(category => (
                    <li key={category}>
                      <NavLink className="dropdown-item" to={`/category/${category}`}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </NavLink>
                    </li>
                  ))
                )}
              </ul>
            </li>
          </ul>
          <NavLink to="/cart" className="btn btn-outline-light position-relative">
            <CartWidget />
            {getTotalItems() > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {getTotalItems()}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;