import React, { useContext } from 'react'

import AdminSlidebar from './AdminSlidebar'

import AdminContent from './AdminContent'
import { myGarage } from '../Context/AuthContext'

const AdminContainer = () => {

   let {songs,setSongs,isPlaying,setIsPlaying}=useContext(myGarage);

  return (
    <>
    <section className='w-full h-[calc(100vh-70px)] flex  bg-slate-800'>
    <AdminSlidebar/>
    <AdminContent/>
    </section>
    </>
  )
}

export default AdminContainer