import React from "react";

const Loader = ({ label = "Loading…" }) => (
  <div className="w-full py-20 flex justify-center text-slate-400" role="status">
    {label}
  </div>
);

export default Loader;
