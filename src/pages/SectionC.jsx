import React from "react";
import wedding from "../assets/image/wedding.jpg"
import reception from "../assets/image/reception.jpg"
import destination from "../assets/image/destination.jpg"
import corporate from "../assets/image/corporate.jpg"
import Engagement from "../assets/image/Engagement.jpg"
import birthday from "../assets/image/birthday.jpg"

export default function SectionC() {
  const events = [
    {
      id: 1,
      img: wedding,
      title: "Royal Weddings",
      text: "Experience grand celebrations at palace-style venues like Fairmont Jaipur, where tradition meets luxury.",
    },
    {
      id: 2,
      img: reception,
      title: "Luxury Receptions",
      text: "Host your elegant evening at the magnificent Rambagh Palace with royal ambience and fine dining.",
    },
    {
      id: 3,
      img: destination,
      title: "Destination Events",
      text: "Celebrate love at surrounded by hills and heritage for the perfect destination vibe.",
    },
    {
      id: 4,
      img: corporate,
      title: "Corporate Gatherings",
      text: "Professional yet elegant spaces at The Leela Jaipur for meetings, conferences, and brand launches.",
    },
    {
      id: 5,
      img: Engagement,
      title: "Engagement Ceremonies",
      text: "Celebrate your engagement in style at The Oberoi Rajvilas, blending serenity with sophistication.",
    },
    {
      id: 6,
      img: birthday,
      title: "Birthday & Private Parties",
      text: "Host unforgettable private events at JW Marriott Jaipur luxury,music, and celebration in one place.",
    },
  ];

  return (
    <section id="Our Signature Events" className="py-20 mb-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6 ">Our Signature Events</h2>
        <p className="text-lg text-gray-600 mb-12">
          From royal weddings to private soirées, we create experiences that reflect your vision and leave lasting impressions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="rounded-xl overflow-hidden hover:shadow-2xl transition border-b-4 shadow-lg bg-white"
            >
              <img
                src={event.img}
                alt={event.title}
                className="w-full h-80 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600">{event.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
