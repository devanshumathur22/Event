import React from "react";
import blur from "../assets/image/blur.jpg"
export default function Parallax() {
  return (
    <section className="h-screen bg-fixed bg-cover bg-center flex items-center justify-center "
      style={{ backgroundImage: `url(${blur})` }}>
      <div className=" bg-opacity-50 p-10 rounded-2xl max-w-3xl">
        <h2 className="text-5xl font-extrabold mb-6 text-white">Our Events</h2>
        <p className="text-2xl leading-relaxed text-white">
          We specialize in creating unforgettable events that are tailored to your style and vision.  
          From weddings and corporate gatherings to private parties and concerts, our expert team 
          handles every detail decor, logistics, catering, and entertainment ensuring every moment is perfect and memorable for you and your guests.
        </p>
      </div>
    </section>
  );
}
