import React from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Carosual = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: false,
  };

  return (
    <div className='w-full h-screen overflow-hidden'>
      <Slider.default {...settings} className='h-full'>
        <div className='w-full h-screen bg-gray-400 flex items-center justify-center text-white text-3xl font-semibold'>
          <h3>1</h3>
        </div>
        <div className='w-full h-screen bg-gray-500 flex items-center justify-center text-white text-3xl font-semibold'>
          <h3>2</h3>
        </div>
        <div className='w-full h-screen bg-gray-600 flex items-center justify-center text-white text-3xl font-semibold'>
          <h3>3</h3>
        </div>
        <div className='w-full h-screen bg-gray-700 flex items-center justify-center text-white text-3xl font-semibold'>
          <h3>4</h3>
        </div>
        <div className='w-full h-screen bg-gray-700 flex items-center justify-center text-white text-3xl font-semibold'>
          <h3>4</h3>
        </div>
        <div className='w-full h-screen bg-gray-700 flex items-center justify-center text-white text-3xl font-semibold'>
          <h3>4</h3>
        </div>
      </Slider.default>
    </div>
  )
}

export default Carosual
