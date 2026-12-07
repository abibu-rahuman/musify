import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const linkCls = ({ isActive }) =>
  `px-3 py-2 rounded-md hover:bg-purple-600/40 ${isActive ? "bg-purple-600/30" : ""}`;

const Menu = () => {
  const { Authuser, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/Login");
  }

  return (
    <nav aria-label="Main">
      <ul className="flex items-center gap-1 md:gap-3 text-[15px] md:text-[17px]">
        <li>
          <NavLink to="/" end className={linkCls}>
            Home
          </NavLink>
        </li>
        {Authuser ? (
          <>
            <li>
              <NavLink to="/playlists" className={linkCls}>
                Playlists
              </NavLink>
            </li>
            {isAdmin && (
              <li>
                <NavLink to="/admin" className={linkCls}>
                  Admin
                </NavLink>
              </li>
            )}
            <li>
              <NavLink to="/profile" className={linkCls}>
                <span className="flex items-center gap-2">
                  <span className="hidden md:inline">{Authuser.displayName}</span>
                  {Authuser.photoURL && (
                    <img src={Authuser.photoURL} alt="Your profile" className="w-9 h-9 rounded-full object-cover" />
                  )}
                </span>
              </NavLink>
            </li>
            <li>
              <button onClick={handleLogout} className="px-3 py-2 rounded-md hover:bg-purple-600/40">
                Log out
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/Login" className={linkCls}>
                Login
              </NavLink>
            </li>
            <li>
              <NavLink to="/Register" className={linkCls}>
                Register
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Menu;
