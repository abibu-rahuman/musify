import React from "react";
import { IoMdEye } from "react-icons/io";
import { useState } from "react";

import { IoMdEyeOff } from "react-icons/io";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { _Auth } from "../Backend/Firebase";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";

const Register = () => {
  let navigate = useNavigate();
  async function handleSubmit(d) {
    d.preventDefault();
    
    try{
        if(userpassword===userconfirmpassword){
          //step 1:create user with email and password
    let userData = await createUserWithEmailAndPassword(_Auth,useremail,userpassword)

    console.log(userData.user)
   
     
   // step 2: Send email verfication
   await sendEmailVerification(userData.user)
   toast.success("code is sent to be "+useremail)
   navigate("/Login")+
   updateProfile(userData.user,{
    displayName:username,
    photoURL:"https://th.bing.com/th/id/R.b2b34517339101a111716be1c203f354?rik=e5WHTShSpipi3Q&pid=ImgRaw&r=0"
   })
        }
        
        else{
          toast.error("Incorrect Password")
        }
    }catch(error){
      toast.error("error "+error.code)
    }
   
  }
  let [data, setData] = useState({
    username: "",
    useremail: "",
    userpassword: "",
    userconfirmpassword: "",
  });
  let { username, useremail, userpassword, userconfirmpassword } = data;
  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  let [eye, setEye] = useState(false);
  function handleClick() {
    setEye(!eye);
  }

  let [eye1, setEye1] = useState(false);
  function handleClick1() {
    setEye1(!eye1);
  }
  return (
    <section className="w-full bg-slate-800 h-[calc(100vh-70px)] flex justify-center flex-col items-center">
      <header>
        <h1 className="text-purple-300 text-[32px] font-bold tracking-wider">
          REGISTER
        </h1>
      </header>
      <main>
        <form
          className="bg-slate-900 w-[400px] border-b-2 h-[500px] mt-4 p-5"
          onSubmit={handleSubmit}
        >
          <div className="py-2 m-1">
            <label
              htmlFor="name"
              className="text-white tracking-widest font-bold"
            >
              Username
            </label>
            <input
              type="name"
              placeholder="Enter your name"
              className="w-[350px] h-[40px] placeholder-white border border-white text-white pl-4 focus:border-fuchsia-800"
              name="username"
              value={username}
              onChange={handleChange}
            />
          </div>
          <div className="py-2 m-1">
            <label
              htmlFor="email"
              className="text-white tracking-widest font-bold"
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-[350px] h-[40px] placeholder-white border border-white text-white pl-4"
              name="useremail"
              value={useremail}
              onChange={handleChange}
            />
          </div>
          <div className="py-2 m-1">
            <label
              htmlFor="password"
              className="text-white tracking-widest font-bold"
            >
              Password
            </label>
            <input
              type={eye ? "text" : "password"}
              placeholder="Enter your password"
              className="w-[350px] h-[40px] placeholder-white border border-white text-white pl-4 "
              name="userpassword"
              value={userpassword}
              onChange={handleChange}
            />
            <span
              onClick={handleClick}
              className="relative left-[330px] bottom-[23px]"
            >
              {eye ? (
                <IoMdEye className="text-white" />
              ) : (
                <IoMdEyeOff className="text-white" />
              )}
            </span>
          </div>
          <div className="py-2 m-1">
            <label
              htmlFor="confirm password"
              className="text-white tracking-widest font-bold"
            >
              Confirm password
            </label>
            <input
              type={eye1 ? "text" : "password"}
              placeholder="Confirm your password"
              className="w-[350px] h-[40px] placeholder-white border border-white text-white pl-4"
              name="userconfirmpassword"
              value={userconfirmpassword}
              onChange={handleChange}
            />
            <span
              onClick={handleClick1}
              className="relative left-[330px] bottom-[23px]"
            >
              {eye1 ? (
                <IoMdEye className="text-white " />
              ) : (
                <IoMdEyeOff className="text-white" />
              )}
            </span>
          </div>
          <div>
          <div className='flex justify-between text-amber-50 py-1 m-1 pr-2'>
                    <h1>Already have an account? </h1>
                    <NavLink to="/Login" className="underline hover:text-blue-500 mr-2">Login</NavLink>
                </div>
            <button className="bg-purple-600 w-[350px] h-[40px] text-white mt-1 cursor-pointer hover:bg-purple-800">
              Register
            </button>
          </div>
        </form>
      </main>
    </section>
  );
};


export default Register;
