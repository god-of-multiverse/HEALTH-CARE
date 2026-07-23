import { NavLink } from "react-router-dom";
import { navigation } from "../../data/navigation";

export default function NavLinks() {
  return (
    <div className="hidden md:flex items-center gap-8">
      {navigation.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            isActive
              ? "text-cyan-400"
              : "text-white hover:text-cyan-300 transition"
          }
        >
          {item.title}
        </NavLink>
      ))}
    </div>
  );
}