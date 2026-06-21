import React from 'react'
import HomeSlider from '../components/HomeSlider/HomeSlider'
import CatSlider from '../components/CatSlider/CatSlider'
import { TbTruckDelivery } from "react-icons/tb";
import AddsBannerSlider from '../components/AddsBannerSlider/AddsBannerSlider';

function Home() {
  return (
    <>
    <HomeSlider />
    <CatSlider />

{/*                                 AFTER CATSLIDER SECTION 1                                   */}
{/*                                    FREESHIPPING STARTS                                              */}

    <section className='py-16 bg-white'>
        <div className='container'>
          <div className='free-shipping w-full py-4 p-4 border-2 border-[#ff5252] flex items-center justify-between rounded-md mb-7'>
            <div className='col1 flex items-center gap-4  '> 
            <TbTruckDelivery  className='text-[50px]'/>
            <span className='text-[20px] font-[600] uppercase '>Free Shipping</span>
            </div>

            <div className='col2'>
              <p className='mb-0 font-[500] '>Free Delivery Now On Your First Order and over $200</p>
            </div>

            <p className=' font-bold text-[25px]'>- Only $200*</p>
          </div>

            {/*                                    FREESHIPPING ENDS                                             */}


            {/*                                    ADS SECTION START                                             */}

          <AddsBannerSlider   items={4}/>
        
        
        
        </div>
    </section>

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