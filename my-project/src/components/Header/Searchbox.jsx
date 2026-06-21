import "../Header/Searchbox.css"
import Button from '@mui/material/Button';
import { IoSearch } from "react-icons/io5";

function Searchbox() {
  return (
    <div className='searchBox  w-[100%] h-[50px] bg-[#e5e5e5] rounded-[5px] relative p-2' >
       < input type="text" placeholder='Search for products, brands and more' className='w-[100%] h-[35px] focus:outline-none bg-inherit p-2 text-[15px] '/>
       <Button className="!absolute  top-[8px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full !text-[#373737] !text-[20px]  " ><IoSearch className="!text-[#4e4e4e]" /></Button>
    
    </div>
  )
}

export default Searchbox