import React from 'react'
import { Link } from 'react-router-dom'


function BannerBox(props) {
  return (
     <div className='box BannerBox overflow-hidden rounded-lg cursor-pointer w-full  group'>
     <Link to={"/"}>
     <img src={props.img} className='w-full h-[200px] object-cover  group-hover:scale-105 group-hover:rotate-1  transition-transform duration-300' alt="banner" />
     </Link>
        
    
       
     </div>
  )
}

export default BannerBox 