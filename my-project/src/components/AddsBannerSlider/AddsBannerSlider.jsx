import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import BannerBox from '../bannerBox/bannerBox';
import banner1 from '../../assets/banner1.png';
import banner2 from '../../assets/banner2.png'
import banner3 from '../../assets/banner3.png'
import banner5 from '../../assets/banner5.png'
import banner6 from '../../assets/banner6.png'
import banner7 from '../../assets/banner7.png'
import banner8 from '../../assets/banner8.png'
import banner9 from '../../assets/banner9.png'
import banner4 from '../../assets/banner4.png'
function AddsBannerSlider(props) {
    return (
        <>
        <div className='py-5  w-full'>

            <Swiper
                slidesPerView={props.items}
                spaceBetween={30}
                navigation={true}
                modules={[Navigation]}
                className="smlBtn">

                <SwiperSlide>
                    <BannerBox img={banner1} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner2} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner3} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner4} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner5} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner6} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner7} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner8} link="/" />
                </SwiperSlide>
                <SwiperSlide>
                    <BannerBox img={banner9} link="/" />
                </SwiperSlide>

                
               

            </Swiper>
                    </div>
        </>
    )
}

export default AddsBannerSlider