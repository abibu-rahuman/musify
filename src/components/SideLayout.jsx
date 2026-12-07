import React from "react";
import { NavLink, Outlet } from "react-router-dom";

// Sidebar (top bar on phones) + routed content. Used by home, profile and admin areas.
const SideLayout = ({ links }) => (
  <section className="flex flex-col md:flex-row min-h-[calc(100vh-70px)] bg-slate-900">
    <aside className="md:w-56 shrink-0 bg-slate-800 border-b md:border-b-0 md:border-r border-slate-700 p-2">
      <nav aria-label="Section">
        <ul className="flex md:flex-col gap-1 overflow-x-auto">
          {links.map((l) => (
            <li key={l.label}>
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-md whitespace-nowrap font-semibold ${
                    isActive ? "bg-purple-600 text-white" : "text-slate-300 hover:bg-slate-700"
                  }`
                }
              >
                {l.icon}
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
    <div className="flex-1 min-w-0">
      <Outlet />
    </div>
  </section>
);

export default SideLayout;
