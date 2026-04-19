import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Главная" },
  { to: "/reading", label: "Чтение" },
  { to: "/grammar", label: "Грамматика" },
  { to: "/dictionary", label: "Словарь" }
];

export function TopNav() {
  return (
    <nav className="sticky top-0 z-20 mb-5 rounded-2xl border border-zinc-100 bg-white/90 p-2 shadow-soft backdrop-blur">
      <ul className="grid grid-cols-4 items-center gap-2">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-center text-sm font-medium transition ${
                  isActive ? "bg-accent text-white" : "text-zinc-500 hover:bg-zinc-50"
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
