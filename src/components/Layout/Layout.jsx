import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import Looding from '../Looding/Looding'

export default function Layout() {
  return (
    <>
    <Navbar />
  

    <Outlet />

    <Footer />
    </>
  )
}
