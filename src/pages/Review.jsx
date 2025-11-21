import React from "react";
import weddingg from "../assets/image/weddingg.jpg";
import corporatee from "../assets/image/corporatee.jpg";
import celebration from "../assets/image/celebration.jpg";

export default function Reviews() {
  const reviews = [
    { id: 1, img: weddingg, text: `Our wedding was magical! Everything was perfectly organized and stress-free.`, name: "Raju Kaliya" },
    { id: 2, img: corporatee, text: `The corporate event was flawless. Guests loved the arrangements and entertainment.`, name: "Pushpa Raj" },
    { id: 3, img: celebration, text: `Highly recommend their team for any celebration. Professional and creative!`, name: "Majnu Jogi" },
  ];

  return (
    <section id="Client Review" className="py-14 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8 ">Client Review</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((r) => (
            <div key={r.id} className="p-5 rounded-xl overflow-hidden hover:shadow-xl transition">
              <img src={r.img} alt="" className="w-full h-72 rounded mb-3 object-cover" />
              <p className="text-gray-700 font-mono  mb-3">"{r.text}"</p>
              <div className="flex justify-center text-amber-500 text-lg mb-1">⭐⭐⭐⭐⭐</div>
              <h3 className="font-mono text-gray-800 text-xl">{r.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
