import React from 'react'

export default function Card({img, title}) {
  return (
    <>
    <div className="card">
  <img src={img} className="card-img-top" alt="meal"/>
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    
  </div>
</div>
    </>
  )
}
