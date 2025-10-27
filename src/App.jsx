import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './components/Home/Home'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import About from './components/About/About'
import Notfound from './components/Notfound/Notfound'
import Contact from './components/Contact/Contact'
import Portfolio from './components/Portfolio/Portfolio'

export default function App() {

  let Route = createHashRouter([
    {path :"" , element : <Layout />,children:[
      {index : true ,element : <Home />},
      {path : "about", element :<About />},
      {path :"*" , element :<Notfound />},
      {path : "contact" , element : <Contact />},
      {path :"portfolio" , element :<Portfolio />}
      
    ]}
  ])
  return (
    <>
    <RouterProvider router={Route}></RouterProvider>
    </>
  )
}
