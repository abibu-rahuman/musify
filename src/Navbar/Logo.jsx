import React from "react";
import { FaMusic } from "react-icons/fa";

const Logo = () => (
  <div className="font-extrabold text-2xl md:text-3xl flex items-center gap-2">
    <FaMusic className="text-purple-400" size={22} />
    MusiFy
  </div>
);

export default Logo;
