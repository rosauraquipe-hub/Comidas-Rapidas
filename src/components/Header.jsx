import "./Header.css"


function Header() {
  return (
    <header className="flex 
    justify-content
    justify-center
    px-10 py-9
    bg-[#000] 
    sticky top-0 z-[100]
    oklch(98.8% 0.003 106.5)
    top-0
    bg-opacity-100
    gap-2

    
    
    
    ">
     <h1>
        <span className="font-bold text-5xl text-red-600 ">DELIS</span>
        <span className="font-bold text-5xl text-yellow-300">ROUS</span>
        
     </h1>

      <nav className="flex gap-10 text-white text-3xl">
        <a className="font-bold hover:text-red-600" href="inicio">Inicio</a>
        <a className="font-bold hover:text-red-600" href="#menu">Menu</a>
        <a className="font-bold hover:text-red-600" href="#galeria">Galeria</a>
        <a className="font-bold hover:text-red-600" href="#Contactos">Contacto</a>
        <a className="font-bold hover:text-red-600" href="#pedidos">Pedidos</a>
      </nav>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-5 bg-yellow-300 rounded-2xl px-4 py-2 text-1xl font-bold cursor-pointer ">ORDENA YA</button>
        <span className="text-4xl cursor-pointer ">🛒</span>
      </div>
    </header>
  );
}

export default Header;
















