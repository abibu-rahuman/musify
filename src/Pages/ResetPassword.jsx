import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { _Auth } from '../Backend/Firebase';
import toast from 'react-hot-toast';

const ResetPassword = () => {
  let navigate=useNavigate();
  let[email,setEmail]=useState("")
  async function handleSubmit(e){
      e.preventDefault();
      try{
        await sendPasswordResetEmail(_Auth,email)
        toast.success(`Reset mail sent to ${email} successfully`)
        navigate('/Login');
      }catch(err){
        console.log(err);
        toast.error(err.code)
      }
  }
  function handleChange(e){
    setEmail(e.target.value);
  }
  return (
      <section className='w-full bg-slate-800 h-[calc(100vh-70px)] flex justify-center flex-col items-center'>
              <header>
                  <h1 className='text-purple-300 text-[32px] font-bold tracking-wider'>LOGIN</h1>
              </header>
              <main>
                  <form className='bg-slate-900 w-[400px] border-b-2 h-[] mt-4 p-5' onSubmit={handleSubmit}>
                      
                      <div className='py-2 m-1'><label htmlFor='email' className='text-white tracking-widest font-bold'>Email</label>
                      <input type='email' placeholder='Enter your email' name='useremail' value={email} className='w-[350px] h-[40px] placeholder-white border border-white text-white pl-4' onChange={handleChange}/>
                      </div>
                      <div>
                          <button className='bg-purple-600 w-[350px] h-[40px] text-white mt-1'>Reset Password</button>
                      </div>
                      <div className='flex gap-3 justify-center pt-2 text-white pb-1'>
                    <NavLink to="/Login" className="underline hover:text-blue-500">Back to login</NavLink>
                </div>
                  </form>
              </main> 
          </section>
  )
}

export default ResetPassword