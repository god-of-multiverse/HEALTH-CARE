import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <h1 className="text-xl font-bold text-cyan-400">
          Galaxious Health
        </h1>

        <div className="flex gap-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/scanner">Scanner</NavLink>
          <NavLink to="/medicine">Medicine</NavLink>
        </div>
      </nav>
    </header>
  );
}