import React from 'react'
import ProfileSidebar from './ProfileSidebar'
import { Outlet } from 'react-router-dom'


const ProfileContainer = () => {
  return (
    <section className='w-full h-[calc(100vh-70px)] flex  bg-slate-800'>
        <ProfileSidebar/>
        <Outlet/>
    </section>
  )
}

export default ProfileContainer