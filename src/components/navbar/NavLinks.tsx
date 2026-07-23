import { NavLink } from "react-router-dom";
import { navigation } from "../../data/navigation";

export default function NavLinks() {
  return (
    <div className="hidden lg:flex items-center gap-8">
      {navigation.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `transition-colors duration-300 ${
              isActive
                ? "text-cyan-400"
                : "text-white hover:text-cyan-300"
            }`
          }
        >
          {item.title}
        </NavLink>
      ))}
    </div>
  );
}