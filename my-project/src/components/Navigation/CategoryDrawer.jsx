import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import { IoClose } from "react-icons/io5";
import { FaRegPlusSquare, FaMinusSquare } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Navigation.css'



function CategoryDrawer(props) {

    const [isSubMenuIndex, setIsSubMenuIndex] = useState(null);
    const [isInnerSubMenuIndex, setIsInnerSubMenuIndex] = useState(null);

    const handlesubmenuIndex = (index) => {
        if (isSubMenuIndex === index) {
            setIsSubMenuIndex(null);
        } else {
            setIsSubMenuIndex(index);
        }
    };

    const handleInnerSubmenuIndex = (index) => {
        if (isInnerSubMenuIndex === index) {
            setIsInnerSubMenuIndex(null);
        } else {
            setIsInnerSubMenuIndex(index);
        }
    };

    const toggleDrawer = (newOpen) => () => {
        props.setIsOpenCatPanel(newOpen);
    };

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" className="category-panel">
            <h3 className='text-[16px] font-[500] p-2 flex items-center justify-between '>
                Shop By Categories <IoClose onClick={toggleDrawer(false)} className='cursor-pointer text-[20px] hover:text-red-500' />
            </h3>

            <div className='scrol'>
                <ul className='w-full'>

    {/* ================= Fashion ================= */}
    <li className='list-none w-full flex flex-col relative'>

        <div className='w-full relative flex items-center'>
            <Link to="/fashion" className='w-full block'>
                <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                    Fashion
                </Button>
            </Link>

            {
                isSubMenuIndex === 0 ?
                    <FaMinusSquare className='absolute right-[15px] cursor-pointer hover:text-red-500'
                        onClick={() => handlesubmenuIndex(0)} />
                    :
                    <FaRegPlusSquare className='absolute right-[15px] cursor-pointer hover:text-red-500'
                        onClick={() => handlesubmenuIndex(0)} />
            }
        </div>


        {isSubMenuIndex === 0 &&
            <ul className='w-full flex flex-col'>

                {/* Apparel */}
                <li className='list-none w-full flex flex-col relative'>

                    <div className='w-full relative flex items-center pl-3'>
                        <Link to="/fashion/apparel" className='w-full block'>
                            <Button className='!text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500 w-full'>
                                Apparel
                            </Button>
                        </Link>

                        {
                            isInnerSubMenuIndex === 0 ?
                                <FaMinusSquare className='absolute right-[15px] cursor-pointer hover:text-red-500'
                                    onClick={() => handleInnerSubmenuIndex(0)} />
                                :
                                <FaRegPlusSquare className='absolute right-[15px] cursor-pointer hover:text-red-500'
                                    onClick={() => handleInnerSubmenuIndex(0)} />
                        }
                    </div>

                    {isInnerSubMenuIndex === 0 &&
                        <ul className='w-full flex flex-col pl-8'>
                            <li><Link to="/fashion/apparel/smart-tablet" className='block py-1 text-[14px] hover:text-red-500'>Smart Tablet</Link></li>
                            <li><Link to="/fashion/apparel/crepe-tshirt" className='block py-1 text-[14px] hover:text-red-500'>Crepe T-Shirt</Link></li>
                            <li><Link to="/fashion/apparel/leather-watch" className='block py-1 text-[14px] hover:text-red-500'>Leather Watch</Link></li>
                            <li><Link to="/fashion/apparel/rolling-diamond" className='block py-1 text-[14px] hover:text-red-500'>Rolling Diamond</Link></li>
                        </ul>
                    }

                </li>


                {/* Outerwear (dropdown icon only) */}
                <li className='list-none w-full relative pl-3'>
                    <Link to="/fashion/outerwear">
                        <Button className='!text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500 w-full'>
                            Outerwear
                        </Button>
                    </Link>
                    <FaRegPlusSquare className='absolute right-[15px] cursor-pointer hover:text-red-500' />
                </li>

                {/* Footwear (dropdown icon only) */}
                <li className='list-none w-full relative pl-3'>
                    <Link to="/fashion/footwear">
                        <Button className='!text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500 w-full'>
                            Footwear
                        </Button>
                    </Link>
                    <FaRegPlusSquare className='absolute right-[15px] cursor-pointer hover:text-red-500' />
                </li>

            </ul>
        }
    </li>



    {/* ================= Jewellery ================= */}
    <li className='list-none w-full'>
        <Link to="/jewellery">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Jewellery
            </Button>
        </Link>
    </li>


    {/* ================= Watches ================= */}
    <li className='list-none w-full'>
        <Link to="/watches">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Watches
            </Button>
        </Link>
    </li>


    {/* ================= Outerwear (Main Category with dropdown icon) ================= */}
    <li className='list-none w-full relative'>
        <Link to="/outerwear">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Outerwear
            </Button>
        </Link>
        <FaRegPlusSquare className='absolute right-[15px] top-[10px] cursor-pointer hover:text-red-500' />
    </li>


    {/* ================= Cosmetics ================= */}
    <li className='list-none w-full'>
        <Link to="/cosmetics">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Cosmetics
            </Button>
        </Link>
    </li>


    {/* ================= Accessories ================= */}
    <li className='list-none w-full'>
        <Link to="/accessories">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Accessories
            </Button>
        </Link>
    </li>


    {/* ================= Electronic ================= */}
    <li className='list-none w-full'>
        <Link to="/electronic">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Electronic
            </Button>
        </Link>
    </li>


    {/* ================= Furniture ================= */}
    <li className='list-none w-full'>
        <Link to="/furniture">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Furniture
            </Button>
        </Link>
    </li>


    {/* ================= Sunglasses ================= */}
    <li className='list-none w-full'>
        <Link to="/sunglasses">
            <Button className='w-full !text-left !justify-start !px-3 !font-[550] !text-[rgba(0,0,0,0.8)] !hover:text-red-500'>
                Sunglasses
            </Button>
        </Link>
    </li>

</ul>


            </div>


        </Box>
    );

    return (
        <>

            <Drawer open={props.isOpenCatPanel} onClose={toggleDrawer(false)}>
                {DrawerList}
            </Drawer>
        </>
    )
}

export default CategoryDrawer