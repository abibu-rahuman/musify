import React from "react";

const AuthCard = ({ title, children }) => (
  <section className="w-full min-h-[calc(100vh-70px)] bg-slate-900 flex flex-col items-center justify-center px-4 py-10">
    <h1 className="text-purple-300 text-3xl font-extrabold tracking-wide">{title}</h1>
    <div className="bg-slate-800 w-full max-w-md mt-5 p-6 rounded-lg border border-slate-700">
      {children}
    </div>
  </section>
);

export default AuthCard;
