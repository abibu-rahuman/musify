import React from 'react'
import Navbar from './Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const Layout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Toaster/>
    </>
  )
}

export default Layout