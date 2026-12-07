import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../Layout";
import ProtectedRoute from "../components/ProtectedRoute";

import Login from "../Pages/Login";
import Register from "../Pages/Register";
import ResetPassword from "../Pages/ResetPassword";

import ProfileContainer from "../Userprofile/ProfileContainer";
import MyAccount from "../Userprofile/Sidebarpages/MyAccount";
import AddProfile from "../Userprofile/Sidebarpages/AddProfile";
import ChangePassword from "../Userprofile/Sidebarpages/ChangePassword";
import Uploadphoto from "../Userprofile/Sidebarpages/Uploadphoto";
import Settings from "../Userprofile/Sidebarpages/Settings";

import AdminContainer from "../admin/AdminContainer";
import Createalbum from "../admin/albumpages/Createalbum";
import AddSongs from "../admin/albumpages/AddSongs";
import ManageAlbums from "../admin/albumpages/ManageAlbums";

import AlbumContainer from "../AlbumLandingPage/AlbumContainer";
import Albums from "../AlbumLandingPage/AlbumPages/Albums";
import AlbumDetails from "../AlbumLandingPage/AlbumPages/AlbumDetails";

import Playlists from "../Playlist/Playlists";
import PlaylistDetails from "../Playlist/PlaylistDetails";

export const Mymap = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "Login", element: <Login /> },
      { path: "Register", element: <Register /> },
      { path: "resetpassword", element: <ResetPassword /> },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <ProfileContainer />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <MyAccount /> },
          { path: "addprofile", element: <AddProfile /> },
          { path: "changepassword", element: <ChangePassword /> },
          { path: "uploadphoto", element: <Uploadphoto /> },
          { path: "setting", element: <Settings /> },
        ],
      },
      {
        path: "admin",
        element: (
          <ProtectedRoute admin>
            <AdminContainer />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Createalbum /> },
          { path: "addsongs", element: <AddSongs /> },
          { path: "manage", element: <ManageAlbums /> },
        ],
      },
      {
        path: "/",
        element: <AlbumContainer />,
        children: [
          { index: true, element: <Albums /> },
          { path: "albumDetails/:id", element: <AlbumDetails /> },
          {
            path: "playlists",
            element: (
              <ProtectedRoute>
                <Playlists />
              </ProtectedRoute>
            ),
          },
          {
            path: "playlists/:id",
            element: (
              <ProtectedRoute>
                <PlaylistDetails />
              </ProtectedRoute>
            ),
          },
        ],
      },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
