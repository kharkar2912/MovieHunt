import React, { useContext, useEffect } from "react";
import Slider from "react-slick";
import { DataContext } from "../context/DataContext";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Carosual() {
  const { data, fetchAllProducts } = useContext(DataContext);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  if (!data || data.length === 0) {
    return (
      <div className="h-[85vh] flex items-center justify-center text-2xl">
        Loading... lodu wait
      </div>
    );
  }
console.log(data);

  return (
    <div className="w-full">
      <Slider.default {...settings}>
        {data.slice(0, 9).map((item) => (
          <div key={item.id}>
            <div
              className="relative w-full h-[85vh] bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${item.backdrop_path})`,
              }}
            >
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-center h-full px-16 text-white">
                <h1 className="text-6xl font-bold mb-4">
                  {item.title || item.name}
                </h1>

                <p className="max-w-2xl text-lg line-clamp-4">
                  {item.overview}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider.default>
    </div>
  );
}