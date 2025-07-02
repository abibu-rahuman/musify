import React from 'react'
import { IoMdEye } from "react-icons/io";
import { useState } from 'react';

import { IoMdEyeOff } from "react-icons/io";
import toast from 'react-hot-toast';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { _Auth } from '../Backend/Firebase';
import { NavLink, useNavigate } from 'react-router-dom';

const Login = () => {
    let navigate=useNavigate()
    async function handleSubmit(e){
        e.preventDefault();
        try{
            let userData=await signInWithEmailAndPassword(_Auth,useremail,userpassword);
            console.log(userData)
            toast.success("Login Successful")
            window.location.assign("/")
        
      }catch(e){
        toast.error("Login failed:"+e.code)
      }
    }
    let [data,setData]=useState(
        {
            useremail:"",
            userpassword:""
        }
    )
    let {useremail,userpassword}=data;
    function handleChange(e){
            setData({...data,[e.target.name]:e.target.value});
            console.log(data)
    }
    let[eye,setEye]=useState(false);
    function handleClick(){
        setEye(!eye)
    }

    
   
  return (
    <section className='w-full bg-slate-800 h-[calc(100vh-70px)] flex justify-center flex-col items-center'>
        <header>
            <h1 className='text-purple-300 text-[32px] font-bold tracking-wider'>LOGIN</h1>
        </header>
        <main>
            <form className='bg-slate-900 w-[400px] border-b-2 h-[] mt-4 p-5' onSubmit={handleSubmit}>
                
                <div className='py-2 m-1'><label htmlFor='email' className='text-white tracking-widest font-bold'>Email</label>
                <input type='email' placeholder='Enter your email' name='useremail' value={useremail} className='w-[350px] h-[40px] placeholder-white border border-white text-white pl-4' onChange={handleChange}/>
                </div>
                <div className='m-1'><label htmlFor='password' className='text-white tracking-widest font-bold'>Password</label>
                <input type={eye?"text":"password"} name='userpassword' placeholder='Enter your password' value={userpassword}  className='w-[350px] h-[40px] placeholder-white border border-white text-white pl-4 ' onChange={handleChange}/>
                <span onClick={handleClick} className='relative left-[330px] bottom-[23px]' >
            {eye ? <IoMdEye className='text-white'/>: <IoMdEyeOff className='text-white' />}
            </span> 
                </div >
                <div className='flex justify-between text-white pb-1 pl-1'>
                    <h1> Forgot password?</h1>
                    <NavLink to="/resetpassword" className="hover:underline hover:text-blue-500 pr-3">Reset Password</NavLink>
                </div>
                <div>
                    <button className='bg-purple-600 w-[350px] h-[40px] text-white mt-1 cursor-pointer hover:bg-purple-800'>Login</button>
                </div>
                <div className='flex gap-3 justify-center pt-2 text-white pb-1'>
                    <h1> New to MusciFY?</h1>
                    <NavLink to="/Register" className="hover:underline text-blue-500">Register Now</NavLink>
                </div>
            </form>
        </main> 
    </section>
  )
}

export default Login