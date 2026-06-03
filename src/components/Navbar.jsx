export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-gray-900 px-6 py-4">
      <h2 className="m-0 text-white text-lg font-bold">Portfolio</h2>
      <ul className="m-0 flex list-none gap-6 p-0">
        <li><a href="#" className="text-gray-300 hover:text-white transition">Inicio</a></li>
        <li><a href="#" className="text-gray-300 hover:text-white transition">Servicios</a></li>
        <li><a href="#" className="text-gray-300 hover:text-white transition">Contacto</a></li>
      </ul>
    </nav>
  );
}