import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

import {
    Autoplay, Navigation
} from 'swiper/modules';

function HomeSlider() {
    return (


        <div className='HomeSlider py-4'>
            <div className='container'>


                <Swiper spaceBetween={10}
                    navigation={true}
                    modules={[Navigation , Autoplay]}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    className="SliderHomeself">

                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img src="https://www.alamy.com/stock-photo/nature-landscape-website-banner-beautiful.html" alt="banner slider" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img src="https://www.alamy.com/stock-photo/nature-landscape-website-banner-beautiful.html" alt="banner slider 2" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img src="https://www.alamy.com/stock-photo/nature-landscape-website-banner-beautiful.html" alt="banner slider 3" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img src="https://www.alamy.com/stock-photo/nature-landscape-website-banner-beautiful.html" alt="banner slider 4" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img src="https://www.alamy.com/stock-photo/nature-landscape-website-banner-beautiful.html" alt="banner slider 5" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img src="https://www.alamy.com/stock-photo/nature-landscape-website-banner-beautiful.html" alt="banner slider 6" />
                        </div>
                    </SwiperSlide>
                </Swiper>

            </div>
        </div>

    )
}

export default HomeSlider