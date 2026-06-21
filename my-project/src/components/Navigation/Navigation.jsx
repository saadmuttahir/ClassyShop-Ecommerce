import Button from '@mui/material/Button'
import { RiMenu2Fill } from "react-icons/ri";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { MdOutlineRocketLaunch } from "react-icons/md";
import './Navigation.css'
import CategoryDrawer from './CategoryDrawer';
import { useState } from 'react';

function Navigation() {
    const [isOpenCatPanel, setIsOpenCatPanel] = useState(false);

    const handleOpenCatPanel = () => {
        setIsOpenCatPanel(true);

    }

    return (
        <>
            <nav className='py-2 w-full '>
                <div className='container flex items-center  justify-end   gap-8'>

                    <div className='col-1 w-[20%]  '>
                        <Button className='!text-black gap-2 w-full !font-[600]    ' onClick={() => handleOpenCatPanel(true)}>
                            <RiMenu2Fill className='text-[18px] !' /> Shop By Categories
                            <FaAngleDown className='text-[13px] ml-auto font-[600]' />  </Button>
                    </div>

                    <div className='col-2 w-[60%]   '>
                        <ul className='flex items-center  gap-3 nav'>
                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252]  hover:!bg-transparent'>
                                        Home
                                    </Button>
                                </Link>
                            </li>
                            <li className='list-none relative'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252]  hover:!bg-transparent'>
                                        Fashion
                                    </Button>
                                </Link>

                                  {/*    FAshions SubMenu Started Now */}

                                <div className='subMenu absolute top-[120%] left-[0%] min-w-[150px] bg-white shadow-md  opacity-0 transition-full '>
                                    <ul>
                                        <li className='list-none w-full relative'>
                                            <Link to="/" className='w-full'>
                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>Men</Button>

                                              {/*    Mens SubMenu Started Now */}


                                                <div className='subMenu absolute top-[0%] left-[100%] min-w-[150px] bg-white shadow-md  opacity-0 transition-full '>
                                                    <ul>
                                                        <li className='list-none w-full '>
                                                            <Link to="/" className='w-full'>
                                                                <Button className='!text-[rgba(0,0,0,0.8)]  w-full !justify-start !text-left !rounded-none'>T-Shirts</Button>
                                                            </Link>
                                                        </li>
                                                        <li className='list-none w-full'>
                                                            <Link to="/" className='w-full'>
                                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>Jeans</Button>
                                                            </Link>
                                                        </li>
                                                        <li className=' list-none w-full'>
                                                            <Link to="/" className='w-full'>
                                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>FootWear</Button>
                                                            </Link>
                                                        </li>
                                                        <li className='list-none w-full'>
                                                            <Link to="/" className='w-full'>
                                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>Watch</Button>
                                                            </Link>
                                                        </li>
                                                    </ul>
                                                </div>

                                                  {/*    Mens SubMenu Ended Now */}
                                            </Link>

                                        </li>
                                        <li className='list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>Womens</Button>
                                            </Link>
                                        </li>
                                        <li className=' list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>Kids</Button>
                                            </Link>
                                        </li>

                                        <li className='list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>Girls</Button>
                                            </Link>
                                        </li>
                                        <li className='list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='!text-[rgba(0,0,0,0.8)] w-full !justify-start !text-left !rounded-none'>Boys</Button>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                              {/*    Fashons SubMenu Started Now */}


                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252]  hover:!bg-transparent'>
                                        Electronics
                                    </Button>
                                </Link>
                            </li>
                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252] hover:!bg-transparent'>
                                        Bags
                                    </Button>
                                </Link>

                            </li>
                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252]  hover:!bg-transparent'>
                                        Footwear
                                    </Button>
                                </Link>
                            </li>
                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252] hover:!bg-transparent'>
                                        Groceries
                                    </Button>
                                </Link>
                            </li>
                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252] hover:!bg-transparent'>
                                        Beauty
                                    </Button>
                                </Link>
                            </li>
                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252] hover:!bg-transparent'>
                                        Wellness
                                    </Button>
                                </Link>
                            </li>
                            <li className='list-none'>
                                <Link to="/" className=' link transition text-[14px] font-[500] '>
                                    <Button className='link transition font-[500] !text-[rgba(0,0,0,0.8)] 
                        hover:!text-[#ff5252] hover:!bg-transparent'>
                                        Jewellery
                                    </Button>
                                </Link>
                            </li>

                        </ul>

                    </div>
                    <div className='col-3 w-[20%]'>
                        <p className='text-[14px] font-[500] flex items-center gap-1 mb-0 mt-0'>
                            <MdOutlineRocketLaunch className='text-[18px] font-[500]' /> Free International Delivery</p>
                    </div>

                </div>
            </nav >

            {/* // category panel drawer portion// */}

            < CategoryDrawer setIsOpenCatPanel={setIsOpenCatPanel} isOpenCatPanel={isOpenCatPanel} />

        </>

    )
}

export default Navigation