import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-slate-800 text-white">
      <Link to="/">Inicio</Link>
      <Link to="/info">Info</Link>
      <Link to="/tools">Herramientas</Link>
      <Link to="/commands">Comandos</Link>
      <Link to="/ia">Asistente IA</Link>
      <Link to="/about">Quienes Somos</Link>
    </nav>
  );
}
