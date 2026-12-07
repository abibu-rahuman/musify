import React from "react";
import { FaUserEdit } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { MdAccountBox, MdAddAPhoto } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import SideLayout from "../components/SideLayout";

const links = [
  { to: "/profile", label: "My account", icon: <MdAccountBox size={20} />, end: true },
  { to: "/profile/addprofile", label: "Edit profile", icon: <FaUserEdit /> },
  { to: "/profile/changepassword", label: "Change password", icon: <RiLockPasswordFill /> },
  { to: "/profile/uploadphoto", label: "Upload photo", icon: <MdAddAPhoto size={20} /> },
  { to: "/profile/setting", label: "Settings", icon: <IoSettingsOutline size={20} /> },
];

const ProfileContainer = () => <SideLayout links={links} />;

export default ProfileContainer;
