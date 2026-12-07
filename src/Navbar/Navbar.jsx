import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import Menu from "./Menu";

const Navbar = () => {
  return (
    <header className="flex h-[70px] bg-slate-950 text-white px-4 md:px-10 justify-between items-center sticky top-0 z-30 border-b border-slate-800">
      <NavLink to="/" aria-label="MusiFy home">
        <Logo />
      </NavLink>
      <Menu />
    </header>
  );
};

export default Navbar;
