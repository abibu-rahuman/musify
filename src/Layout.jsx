import React from "react";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./Navbar/Navbar";
import CustomAudioPlayer from "./components/CustomAudioPlayer";

// The player lives here so music keeps playing while you move between pages.
const Layout = () => {
  return (
    <>
      <Navbar />
      <main className="pb-28">
        <Outlet />
      </main>
      <CustomAudioPlayer />
      <Toaster position="top-center" />
    </>
  );
};

export default Layout;
