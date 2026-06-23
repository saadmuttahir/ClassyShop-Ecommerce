import React from 'react'
import './CatSlider.css';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';


function CatSlider() {
    return (
        <div className="HomeCatSlider pt-4 py-8 ">
            <div className='container'>

                <Swiper
                    slidesPerView={8}
                    spaceBetween={30}
                    navigation={true}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaC0ymgSnw63B3GSEwRLiw2uxwJ0hCgeQqMFUlE0TZ6YcHW24vu0MdNWM&s" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Fashion</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVxebPdO23cxNoMETwLSlnNljPs0NJJVc3W5dGVzWXk-cFnyDS97SYWO8&s" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Electronics</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/free-vector/cute-bag-backp…-flat_138676-11850.jpg?semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Bags</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/premium-photo/png-brown-desert-boots-mockup-unisex-footwear-fashion_53876-1021335.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>FootWear</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/premium-photo/metal-shopping-basket-with-groceries-isolated-white_392895-193919.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[65px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Groceries</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/premium-psd/radiant-beauty-portrait-young-woman-with-glowing-skin_1295366-176381.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Beauty</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/premium-vector/collection-yoga-relax-meditation-doodles-illustrating-poses-symbols-wellness-enthusiasts_97729-1382.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Wellness</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4   px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/premium-photo/crystal-gold-metallic-diamond-necklace-silver-pattern-white-background-wedding-engagement-jewellery_1280710-8723.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Jewellery</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/free-vector/sport-equipment-concept_1284-13034.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Sports</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/free-vector/painting-abstract-concept-vector-illustration-amateur-painter-home-course-learn-about-drawing-boost-your-creativity-art-therapy-exercises-online-sketching-lesson-kids-abstract-metaphor_335657-1675.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Arts</h3>
                        </div>
                        </Link>
                    </SwiperSlide>
                    <SwiperSlide>
                        <Link to="/">
                        <div className='item py-4  px-3 bg-white rounded-sm  text-center flex justify-center items-center flex-col'>
                            <img src="https://img.freepik.com/free-vector/illustration-social-media-concept_53876-18383.jpg?ga=GA1.1.145608270.1772661383&semt=ais_hybrid&w=740&q=80" alt="catslider" className='w-[60px]  transition-all' />
                            <h3  className='text-[18px] font-[500] mt-3'>Technology</h3>
                        </div>
                        </Link>
                    </SwiperSlide>

                </Swiper>


            </div>
        </div>
    )
}

export default CatSlider