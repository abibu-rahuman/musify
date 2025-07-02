import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Resetpassword from "../Pages/Resetpassword";
import ProfileContainer from "../Userprofile/ProfileContainer";

import ChangePassword from "../Userprofile/Sidebarpages/ChangePassword";
import Uploadphoto from "../Userprofile/Sidebarpages/Uploadphoto";
import Settings from "../Userprofile/Sidebarpages/Settings";
import AdminContainer from "../admin/AdminContainer";

import MyAccount from "../UserProfile/Sidebarpages/MyAccount";
import AddProfile from "../UserProfile/Sidebarpages/AddProfile";
import AlbumContainer from "../AlbumLandingPage/AlbumContainer";
import Createalbum from "../admin/albumpages/Createalbum";
import Albums from "../AlbumLandingPage/AlbumPages/Albums";
import AlbumDetails from "../AlbumLandingPage/AlbumPages/AlbumDetails";

 export let Mymap=createBrowserRouter([
{
    path:"/",
    element:<Layout/>,
    children:[
        // {
        //     path:"/",
        //     element:<Home/>
        // },
        {
            path:"/Login",
            element:<Login/>
        },
        {
            path:"/Register",
            element:<Register/>
        },
        {
            path:"/resetpassword",
            element:<Resetpassword/>
        },
        {
            path:"/profile",
            element:<ProfileContainer/>,
            children:[
                {
                    index:true,
                    element:<MyAccount/>
                },
                {
                    path:"addprofile",
                    element:<AddProfile/>
                },
                {
                    path:"changepassword",
                    element:<ChangePassword/>
                },
                {
                    path:"uploadphoto",
                    element:<Uploadphoto/>
                },
                {
                    path:"setting",
                    element:<Settings/>
                },
                
            ]
        },
        {
            path:"admin",
            element:<AdminContainer/>,
            children:[{
             index:true,
             element:<Createalbum/>
            }]

        },
        {
            path:"/",
            element:<AlbumContainer/>,
            children:[
                {
                    index:true,
                    element:<Albums/>
                },
                {
                    path:"albumDetails/:title",
                    element:<AlbumDetails/>
                }
            ]
        }

    ]
    
    
}
])