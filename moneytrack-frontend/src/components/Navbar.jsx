import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  const activo = (ruta) =>
    location.pathname === ruta ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">💰</span>
        <span className="brand-name">MoneyTrack</span>
      </div>

      <ul className="navbar-menu">
        <li><Link to="/dashboard" className={activo('/dashboard')}>Dashboard</Link></li>
        <li><Link to="/movimientos" className={activo('/movimientos')}>Movimientos</Link></li>
        <li><Link to="/categorias" className={activo('/categorias')}>Categorías</Link></li>
        <li><Link to="/presupuesto" className={activo('/presupuesto')}>Presupuesto</Link></li>
        <li><Link to="/estadisticas" className={activo('/estadisticas')}>Estadísticas</Link></li>
      </ul>

      <div className="navbar-user">
        <span className="user-name">Hola, {usuario?.nombre}</span>
        <button onClick={handleLogout} className="btn-logout">Salir</button>
      </div>
    </nav>
  );
}
