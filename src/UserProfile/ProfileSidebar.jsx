import React from "react";
import { NavLink } from "react-router-dom";
import { MdAccountBox, MdAddAPhoto } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";

const Profilesidebar = () => {
  return (
    <section className="basis-[16%] bg-slate-600 text-white p-2 font-bold text-[18px] ">
      <nav>
        <ul className="flex flex-col gap-3">
          <li>
            <NavLink to="" className="hover:bg-slate-400 w-full p-3 py-2 rounded flex items-center gap-1 ">
              <MdAccountBox className="text-slate-200" />
              <h1>My Account</h1>
            </NavLink>
          </li>
          <li>
            <NavLink to="addprofile" className="hover:bg-slate-400 w-full p-3 py-2 rounded flex items-center gap-1">
              <FaUserEdit className="text-slate-200" />
              <h1>Add Profile</h1>
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile/changepassword"className="hover:bg-slate-400 w-full p-3 py-2 block rounded flex items-center gap-1 ">
              <RiLockPasswordFill className="text-slate-200" />
              <h1>Change Password</h1>
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile/uploadphoto" className="hover:bg-slate-400 w-full p-3 py-2 rounded flex items-center gap-1 ">
              <MdAddAPhoto className="text-slate-200" />
              <h1>Upload Photo</h1>
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile/setting"className="hover:bg-slate-400 w-full p-3 py-2 block rounded flex items-center gap-1 ">
              <IoSettingsOutline className="text-slate-200" />
              <h1>Settings</h1>
            </NavLink>
          </li>
        </ul>
      </nav>
    </section>
  );
};

export default Profilesidebar;