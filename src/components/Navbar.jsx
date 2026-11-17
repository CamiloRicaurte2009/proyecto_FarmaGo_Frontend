import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/#servicios', texto: 'Servicios Farmacéuticos' },
  { to: '/#sede', texto: 'Turnos y Guardias' },
  { to: '/login', texto: 'Subir Fórmula' },
  { to: '/#categorias', texto: 'Catálogo' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const salir = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to="/dashboard" className="brand">
        <span className="brand-logo">+</span> FarmaGo
      </Link>

      {/* Enlaces públicos: solo cuando no hay sesión */}
      {!user && (
        <nav className="navbar-links">
          {enlaces.map((e) => <Link key={e.texto} to={e.to}>{e.texto}</Link>)}
        </nav>
      )}

      {user ? (
      <div className="navbar-user">
        <Link to="/perfil" className="user-chip" title="Mi perfil">
          <span className="avatar">{user.nombre.charAt(0).toUpperCase()}</span>
          <span className="user-name">{user.nombre}</span>
        </Link>
        <button className="btn btn-outline" onClick={salir}>Salir</button>
      </div>
      ) : (
        <div className="navbar-user">
            <Link to="/login" className="btn btn-outline">Iniciar sesión</Link>
            <Link to="/registro" className="btn btn-primary navbar-cta">Crear cuenta</Link>
        </div>
      )}
    </header>
  );
}
