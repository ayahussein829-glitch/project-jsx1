import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className='bg-danger-subtle text-black pt-4 pb-4'>
        <div className="container p-4">
            <div className="row">
                <div className="col-lg-4 text-center">
                    <h2>LOCATION</h2>
                    <p>2215 John Daniel Drive</p>
                    <p className=''>Clark, MO 65243</p>
                </div>
                <div className="col-lg-4 text-center">
                    <h2>AROUND THE WEB</h2>
                    <div className=' m-3 fs-5'>
                    <i className="fa-brands fa-facebook icon"></i>
                    <i className="fa-brands fa-twitter icon"></i>
                    <i className="fa-brands fa-linkedin-in icon"></i>
                    <i className="fa-solid fa-globe icon"></i>
                    </div>
                    
                </div>
                <div className="col-lg-4 text-center">
                    <h2>ABOUT FREELANCER</h2>
                    <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                </div>
            </div>
            
        </div>
    </footer>
    
    <div className='bg-light'>
                <p className='text-center p-4 m-0 '>Copyright © Your Website 2021</p>
            </div>
    </>
  )
}
