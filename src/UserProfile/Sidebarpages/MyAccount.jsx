import React, { useState, useEffect, useContext } from "react";
import { LuUserRoundX } from "react-icons/lu";
import { NavLink } from "react-router-dom";


import { doc, onSnapshot } from "firebase/firestore";

import { _DB } from "../../Backend/Firebase";
import { myGarage } from "../../Context/AuthContext";

const MyAccount = () => {
  const { Authuser } = useContext(myGarage);
  const [userData, setUserData] = useState(null);
  // let {uid}=Authuser || {}

  useEffect(() => {
    if (Authuser?.uid) {
      const userRef = doc(_DB, "user_profile", Authuser.uid);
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
 

  return (
    <section className="h-full w-full text-white flex justify-center mt-15">
      <header className="relative w-[60%] h-[450px] bg-slate-800 flex flex-col items-center">
        <img
          src={Authuser?.photoURL}
          alt="User"
          className="rounded-full h-[100px] w-[100px] absolute top-[-30px]"
        />
        <div className="mt-20 text-center">
          <h4 className="text-xl font-bold text-gray-400">{Authuser?.displayName}</h4>
          <h5 className="text-xl font-bold text-gray-400">{Authuser?.email}</h5>
        </div>

        <div className="w-full h-[550px] bg-slate-900 mt-4 flex flex-col items-center">
          {userData ? (
            <section className="w-full p-5">
              <div className="flex gap-10">
                <div className="flex border w-[50%] px-3 py-2 rounded-md gap-2">
                  <h1 className="font-bold text-xl text-white">Full Name:</h1>
                  <span className="font-bold text-xl text-white">{userData.firstname} {userData.lastname}</span>
                </div>
                <div className="flex border w-[50%] px-3 py-2 rounded-md gap-2">
                  <h1 className="font-bold text-xl text-white">Date Of Birth:</h1>
                  <span className="font-bold text-xl text-white">{userData.dob}</span>
                </div>
              </div>

              <div className="flex justify-between gap-10 mt-5">
                <div className="flex border w-[20%] px-3 py-2 rounded-md gap-2">
                  <h1 className="font-bold text-xl text-white">Age:</h1>
                  <span className="font-bold text-xl">{userData.age}</span>
                </div>
                <div className="flex border w-[25%] px-3 py-2 rounded-md gap-2">
                  <h1 className="font-bold text-xl text-white">Gender:</h1>
                  <span className="font-bold text-xl">{userData.gender}</span>
                </div>
                <div className="flex border w-[28%] px-3 py-2 rounded-md gap-2">
                  <h1 className="font-bold text-xl text-white">Language:</h1>
                  <span className="font-bold text-xl">{userData.language}</span>
                </div>
              </div>

              <div className="flex justify-between gap-10 mt-5">
                <div className="flex border w-full h-[100px] px-3 py-2 rounded-md gap-2">
                  <h1 className="font-bold text-xl text-white">Address:</h1>
                  <span className="font-bold text-xl">{userData.address}</span>
                </div>
              </div>

              <div className="flex justify-center mt-2">
                <button className="mt-5">
                  <NavLink to="/profile/addprofile" className="px-4 py-2 rounded-2xl bg-green-500 text-white">
                    Update Profile
                  </NavLink>
                </button>
              </div>
            </section>
          ) : (
            <div className="text-center w-full">
              <h1 className="text-3xl text-white bg-slate-900 mt-4 py-4">
                User Information Not Updated
              </h1>
              <LuUserRoundX className="text-red-600 text-[200px] mx-auto mt-4" />
              <button className="mt-5">
                <NavLink to="addprofile" className="px-4 py-2 rounded-2xl bg-green-800 text-white hover:bg-green-700">
                  Add Profile
                </NavLink>
              </button>
            </div>
          )}
        </div>
      </header>
    </section>
  );
};

export default MyAccount;