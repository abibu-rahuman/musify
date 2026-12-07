import React from "react";
import { MdAddCircleOutline, MdLibraryMusic, MdOutlineAlbum } from "react-icons/md";
import SideLayout from "../components/SideLayout";

const links = [
  { to: "/admin", label: "Create album", icon: <MdOutlineAlbum size={20} />, end: true },
  { to: "/admin/addsongs", label: "Add songs", icon: <MdAddCircleOutline size={20} /> },
  { to: "/admin/manage", label: "Manage albums", icon: <MdLibraryMusic size={20} /> },
];

const AdminContainer = () => <SideLayout links={links} />;

export default AdminContainer;
