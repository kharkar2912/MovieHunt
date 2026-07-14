import React, { useContext, useEffect } from "react";
import Slider from "react-slick";
import { DataContext } from "../context/DataContext";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { TrendingUp } from "lucide-react";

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
      <div className="h-full flex items-center justify-center text-2xl">
        Loading....
      </div>
    );
  }
  console.log(data);

  return (
    <div className="w-full h-screen">
      <Slider.default {...settings}>
        {data.slice(0, 9).map((item) => (
          <div key={item.id}>
            <div
              className="relative w-full h-[100vh] bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${item.backdrop_path})`,
              }}
            >
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-center h-full px-16 text-white">
                <p className="w-fit text-red-500 px-3 py-1 border-2 border-red-600 rounded-full flex items-center gap-1">
                  Trending Now<TrendingUp />
                </p>
                <h1 className="text-6xl font-bold mb-4">
                  {item.title || item.name}
                </h1>

                <p className="max-w-2xl text-lg line-clamp-4">
                  {item.overview}
                </p>

                <button className="w-fit bg-red-600 text-white px-6 py-3 rounded-lg mt-5 hover:bg-red-700 cursor-pointer transition-all">
                  Watch Trailer
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider.default>
    </div>
  );
}