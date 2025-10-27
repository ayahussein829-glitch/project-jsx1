import React, { useState } from 'react'
import myStyle from './Contact.module.css'
export default function Contact() {

  const [ShowLabelName, setShowLabelName] = useState(false);
  const [ShowLabelAge, setShowLabelAge] = useState(false);
  const [ShowLabelEmail, setShowLabelEmail] = useState(false);
  const [ShowLabelPassword, setShowLabelPassword] = useState(false);
  return (
    <>
    <div classPassword='d-flex flex-column justify-content-center align-items-center p-5'>
        <h1 className='line fw-bolder fs-1 mb-0 pb-0'>ConatctSection</h1>
        <span className="star pt-0 mt-0 fs-1">🖤</span>
    </div>
    <form >
      <div className="container">
        <div className="mb-3">
           {ShowLabelName &&
             <label for="exampleFormControlInput1" className="form-label text-black fs-3">UserName :</label>}
           <input onFocus={()=> setShowLabelName(true)} 
                  onBlur={()=>setShowLabelName(false)} type="text" className={`${myStyle['form-control']} form-control`} id="exampleFormControlInput1" placeholder="UserName"/>
        </div> 
        <div className="mb-3">
           {ShowLabelAge && 
            <label for="exampleFormControlInput1" className="form-label text-black ">UserAge :</label>}
           <input onFocus={()=> setShowLabelAge(true)}
                  onBlur={()=>setShowLabelAge(false)}  type="email" className={`${myStyle['form-control']} form-control`} id="exampleFormControlInput1" placeholder="UserAge"/>
        </div>
        <div className="mb-3">
           {ShowLabelEmail && 
            <label for="exampleFormControlInput1" className="form-label text-black fs-5">UserEmail : </label>}          
            <input onFocus={()=> setShowLabelEmail(true)}
                  onBlur={()=>setShowLabelEmail(false)}  type="email" className={`${myStyle['form-control']} form-control`} id="exampleFormControlInput1" placeholder="UserEmail"/>
        </div>
        <div className="mb-3">
           {ShowLabelPassword && 
             <label for="exampleFormControlInput1" className="form-label text-black fs-5">UserPassword :</label>}
           <input onFocus={()=> setShowLabelPassword(true)}
                  onBlur={()=>setShowLabelPassword(false)}  type="email" className={`${myStyle['form-control']} form-control`} id="exampleFormControlInput1" placeholder="UserPassword"/>
        </div>
        
        <button type="button" className="btn btn-dark mb-5">Send Message</button>
      </div>
    </form>
    </>
  )
}
