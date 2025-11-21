import React from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import a from "../assets/image/wedding.jpg"
import b from "../assets/image/Fairmont.jpg"
import c from "../assets/image/cultural.jpg"
import d from "../assets/image/concert.jpg"
import e from "../assets/image/blur.jpg"
import f from "../assets/image/b.jpg"
import g from "../assets/image/ outdoor.jpg"
const images = [ a,b,c,d,e,f,g];
const NextArrow = ({ onClick }) => (
  <div id="Gallery"
    className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/70 hover:bg-white text-black p-2 rounded-full shadow-lg cursor-pointer transition"
    onClick={onClick}>
    <ChevronRight size={22} />
  </div>
);
const PrevArrow = ({ onClick }) => (
  <div
    className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/70 hover:bg-white text-black p-2 rounded-full shadow-lg cursor-pointer transition"
    onClick={onClick}
  >
    <ChevronLeft size={22} />
  </div>
);
const SectionA = () => {
  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };
  return (
    <section id="Gallery" className="w-full py-14 bg-gradient-to-br from-gray-100 to-gray-200 flex justify-center">
      <div className="w-[90%] md:w-full relative">
        <Slider {...settings}>
          {images.map((img, i) => (
            <div key={i} className="px-3">
              <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 ease-out transform hover:scale-105 hover:rotate-1">
                <img
                  src={img}
                  alt=""
                  className="w-full h-[60vh] object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"/>
                
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};
export default SectionA;
