import React from 'react'
import loading from './Looding.module.css'

export default function Looding() {
  return (
    <>
    <div className={` position-fixed top-0 bottom-0 start-0 end-0 z-3 bg-light bg-opacity-50 d-flex justify-content-center align-items-center `}>
        <div className={`${loading.loader}`}></div>
      
    </div>
    </>
  )
}
