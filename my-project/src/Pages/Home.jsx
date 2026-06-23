import React from 'react'
import HomeSlider from '../components/HomeSlider/HomeSlider'
import CatSlider from '../components/CatSlider/CatSlider'
import { TbTruckDelivery } from "react-icons/tb";
import AddsBannerSlider from '../components/AddsBannerSlider/AddsBannerSlider';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import ProductsSlider from '../components/ProductsSlider/ProductsSlider';

function Home() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <HomeSlider />
      <CatSlider />

      {/*                                 AFTER CATSLIDER SECTION 1                                   */}

      {/*                                    FREESHIPPING STARTS                                              */}
      <section className='py-16 bg-white'>
        <div className='container'>
          <div className='free-shipping w-[80%] m-auto py-4 p-4 border-2 border-[#ff5252] flex items-center justify-between rounded-md mb-7'>
            <div className='col1 flex items-center gap-4  '>
              <TbTruckDelivery className='text-[50px]' />
              <span className='text-[20px] font-[600] uppercase '>Free Shipping</span>
            </div>

            <div className='col2'>
              <p className='mb-0 font-[500] '>Free Delivery Now On Your First Order and over $200</p>
            </div>

            <p className=' font-bold text-[25px]'>- Only $200*</p>
          </div>

          {/*                                    FREESHIPPING ENDS                                             */}


          {/*                                    ADS SECTION START                                             */}

          <AddsBannerSlider items={4} />
         
        </div>
      </section>
 {/*                                    ADS SECTION ENDS                                             */}


        {/*                                    POPULAR PRODUCTS START                                             */}

      <section className='bg-white py-4 ' >
        <div className='container'>
          <div className='flex items-center justify-between'>
            <div className='leftSec '>
              <h2 className='text-[22px] font-[600]'>Popular Products</h2>
              <p className='text-[14px] font-[400]'>Donot miss the current offers untill the end of June</p>
            </div>
            <div className='rightSec w-[60%]'>

              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                aria-label="scrollable auto tabs example"
              >
                <Tab label="Fashion" />
                <Tab label="Electronics" />
                <Tab label="Bags" />
                <Tab label="Footwear" />
                <Tab label="Groceries" />
                <Tab label="Beauty" />
                <Tab label="Well ness" />
               < Tab label="Jewellery" />
                <Tab label="Sports" />
                <Tab label="Toys" />

              </Tabs>
            </div>

          </div>

          <ProductsSlider items={5} />
        </div>
      </section>

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />


    </>
  )
}

export default Home