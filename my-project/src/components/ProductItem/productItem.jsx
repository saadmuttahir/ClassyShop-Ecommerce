import React from 'react';
import './productItems.css';
import { Link } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import { FaRegHeart } from "react-icons/fa";
import { MdZoomOutMap } from "react-icons/md";
import { LuGitCompare } from "react-icons/lu";

function productItem() {
  return (
    <div className='ProductItem rounded-md overflow-hidden shadow-lg  '>

      <div className='group imgWrapper  w-[100%] h-[220px] overflow-hidden rounded-md  relative '> 
        <img src="https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?
        w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZHJlc3N8ZW58MHx8MHx8fDA%3D"
         alt="amazon img"  className='w-full'/>

         <span className='discount flex items-center absolute z-50 rounded-md
           top-[10px] left-[10px] p-1 text-[12px] font-[500] bg-primary text-white '> -20% </span>

           <div className='actions  absolute top-[-200px] right-[5px] z-50  flex items-center gap-2 flex-col w-[50px]
           transition-all duration-300 ease-in-out group-hover:top-[15px]  '>
            
            <Button className='!w-[35px] !h-[35px] !min-w-[35px]  !rounded-full !bg-white text-black
             hover:!bg-primary hover:text-white group'>
              <MdZoomOutMap className='text-[18px] !text-black group-hover:text-white hover:!text-white'/>
             </Button>
            
            <Button className='!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-white !text-black
             hover:!bg-primary hover:!text-white group'>
              <LuGitCompare className='text-[18px] !text-black group-hover:text-white hover:!text-white'/>
             </Button>
           
            <Button className='!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-white !text-black
             hover:!bg-primary hover:!text-white group'>
              <FaRegHeart className='text-[18px] !text-black group-hover:text-white hover:!text-white'/>
             </Button>
           

            
           </div>
      </div>


      <div className='info p-3 shadow-lg py-5 '>
        <h6 className='text-[13px]'> <Link to="/" className="link transition-all">SHEIN </Link></h6>
        <h3 className='text-[13px] title mt-1 mb-2 font-[500] text-[#000]'>
           <Link to="/" className="link transition-all">V-Neck Romper with Braided /Rope Straps & Matching Belt </Link>
        </h3>

        <Rating name="size-small" defaultValue={2} size="small" readonly />

        <div className=' flex items-center gap-3 '>
          <span className='oldPrice line-through font-[500] text-[15px] opacity-50' >$ 25.00</span>
          <span className='Price text-primary font-[600] text-[16px] ' >$ 25.00</span>
          </div>
    
      </div>
        
    </div>
  )
}

export default productItem