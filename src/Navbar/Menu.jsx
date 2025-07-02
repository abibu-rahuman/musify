import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import React, {useContext, useEffect, useState } from "react";
import { _DB } from "../Backend/Firebase";
import { NavLink } from "react-router-dom";
import { myGarage } from "../Context/AuthContext";
import { _Auth } from "../Backend/Firebase";

const Menu = () => {
  let {Authuser, logout} = useContext(myGarage);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (Authuser?.uid) {
      const userRef = doc(_DB, "user_profile", Authuser?.uid);
      const unsubscribe = onSnapshot(userRef, (snapshot) => {
        if (snapshot.exists()) {
          setUserData(snapshot.data());
        } else {
          console.log("No user data found");
        }
      });

      return () => unsubscribe();
    }
  }, [Authuser?.uid]);

  function AuthenticatedUser() {
    return (
      <>
        {userData?.role == "admin" && (
          <NavLink to="/admin" className="px-4 py-2 rounded-md hover:bg-blue-600 flex items-center gap-2">
            <h1>Admin</h1>
          </NavLink>
        )}
        <li>
          <NavLink
            to="/profile"
            className="px-4 py-2 rounded-md hover:bg-blue-600 flex items-center gap-2"
          >
            <h1>{Authuser.displayName} </h1>
            <img
              src={Authuser.photoURL}
              alt=""
              className="w-[40px] rounded-full"
            />
          </NavLink>
        </li>

        <button
          onClick={logout}
          className="px-4 py-2 rounded-md hover:bg-blue-600"
        >
          LogOut
        </button>
      </>
    );
  }
  function AnonymousUser() {
    return (
      <>
        <li>
          <NavLink
            to="/Login"
            className="px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Login
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/Register"
            className="px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Register
          </NavLink>
        </li>
      </>
    );
  }
  return (
    <>
      <ul className="flex gap-5 text-[18px] items-center">
        <li>
          <NavLink to="/" className="px-4 py-2 rounded-md hover:bg-blue-600">
            Home
          </NavLink>
        </li>

        {Authuser ? <AuthenticatedUser /> : <AnonymousUser />}
      </ul>
    </>
  );
};

export default Menu;