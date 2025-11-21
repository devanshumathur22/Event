import { useState } from "react";
import Fairmont from "../assets/image/Fairmont.jpg"
import Rambagh from "../assets/image/Rambagh.jpg"
import taj from "../assets/image/Taj.jpg"

export default function SectionB() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const events = [
   {
    id: 1,
    img: Fairmont,
    heading: "Discover Your Perfect Wedding Venue",
    title: "Fairmont Jaipur",
    desc: `Fairmont Jaipur is a luxurious palace-style resort  ` 
   
  },
  {
    id: 2,
    img: Rambagh,
    heading: "Discover Your Perfect Wedding Venue",
    title: "Rambagh Palace Jaipur",
    desc: `Rambagh Palace Jaipur, once the residence of the Maharaja`
    
  },
  {
    id: 3,
    img: taj,
    heading: "Discover Your Perfect Wedding Venue",
    title: "Taj Amer Jaipur",
    desc: `Taj Amer Jaipur is a serene and elegant luxury hotel   
    `
  }
];

  return (
    <section className="py-20 px-10">
      <div className="max-w-6xl lg:flex gap-12">
        <div className="lg:w-1/3 mb-8 lg:mb-0">
          <h2 className="text-4xl font-bold font-mono mb-4">Our Events</h2>
          <p className="text-lg">
            We create unforgettable experiences through expert planning and seamless execution. From weddings and corporate meets to private parties and concerts, every event is crafted with perfection. Our team manages every detail — décor, design, logistics, and coordination — so you can relax and enjoy. Let us turn your vision into a beautiful and memorable celebration.
          </p>
        </div>
          <div className="lg:max-w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="group rounded-xl overflow-hidden shadow-lg cursor-pointer bg-white">
              <img
                src={event.img}
                alt={event.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="">
                <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-4">{event.desc}</p>
                <button
                  onClick={() => setSelectedEvent(event)}
                  className="bg-amber-500 hover:bg-amber-600 text-black cursor-pointer px-4 py-2 rounded-lg font-semibold"
                >
                  View More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
     {selectedEvent && (
  <div className="fixed bg-white backdrop-blur-sm inset-0 bg-opacity-60 flex items-center justify-center z-50 p-4">
    <div className="rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden">
      
      {/* Image */}
      <img
        src={selectedEvent.img}
        alt={selectedEvent.title}
        className="w-full h-64 object-cover"
      />

      {/* Content */}
      <div className="p-6 relative">
        <button
          onClick={() => setSelectedEvent(null)}
          className="absolute top-3 right-3 text-gray-700 text-xl font-bold"
        >
          ×
        </button>
        <h3 className="text-2xl font-bold mb-3">{selectedEvent.title}</h3>
        <p className="text-gray-700 mb-4">{selectedEvent.desc}</p>
        <ul className="list-disc mb-4 text-gray-700">
          <li>Luxurious accommodations for guests</li>
          <li>Royal décor & theme planning</li>
          <li>Spacious banquet halls and lawns</li>
          <li>Professional catering services</li>
          <li>Photography & videography packages</li>
          <li>Entertainment & live music arrangements</li>
          <li>Experienced event planners for seamless coordination</li>
        </ul>
        <button className="bg-amber-500 hover:bg-amber-600 text-black px-5 py-2 rounded-lg font-semibold mt-2">
          Book Now
        </button>
      </div>
    </div>
  </div>
)}
    </section>
  );
}
