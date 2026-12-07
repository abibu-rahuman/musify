import React from "react";
import { MdQueueMusic } from "react-icons/md";
import { SiApplemusic } from "react-icons/si";
import SideLayout from "../components/SideLayout";

const links = [
  { to: "/", label: "Albums", icon: <SiApplemusic />, end: true },
  { to: "/playlists", label: "My playlists", icon: <MdQueueMusic size={20} /> },
];

const AlbumContainer = () => <SideLayout links={links} />;

export default AlbumContainer;
