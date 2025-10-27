import React from 'react'
import Avatar from '../../assets/images/Avatar-removebg-preview.png'


export default function Home() {
  return (
   
    <>
    
    <div className='d-flex flex-column justify-content-center align-items-center p-5'>
        <img style={{ width: "300px", height: "300px" }} src={Avatar} alt="avatar" />
        <h1 className='line fw-bolder mb-0 pb-0'>start Framework</h1>
        <span className="star pt-0 mt-0 fs-1">🖤</span>
        <p>Graphic Artist - Web Designer - Illustrator</p>
    </div>
    </>
  )
}

