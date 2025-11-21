import { useState } from "react";
import corporate from "../assets/image/corporate.jpg";
import wedding from "../assets/image/wedding.jpg";
import birthday from "../assets/image/birthday.jpg";
import cultural from "../assets/image/cultural.jpg";
import concert from "../assets/image/concert.jpg";
import exhibition from "../assets/image/exhibition.jpg";
import privateparty from "../assets/image/privateparty.jpg";
import outdoor from "../assets/image/ outdoor.jpg";

export default function Booking() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Corporate Events",
      img: corporate,
      desc: "We organize impactful corporate events including conferences, product launches, seminars, and annual functions. Our team ensures every aspect—from venue setup to audio-visuals—is handled with precision. We focus on brand presence, guest comfort, and seamless coordination. Each event is tailored to reflect your company’s identity and professionalism. Whether it’s a small team meeting or a large-scale summit, we deliver excellence with attention to detail."
    },
    {
      id: 2,
      title: "Wedding Planning",
      img: wedding,
      desc: "From intimate ceremonies to grand celebrations, we design weddings that tell your love story. Our services cover theme creation, décor, catering, entertainment, photography, and guest management. We work closely with couples to bring their vision to life with elegance and creativity. Every moment is crafted beautifully, ensuring memories that last a lifetime. Leave the stress to us and enjoy your big day worry-free."
    },
    {
      id: 3,
      title: "Birthday Parties",
      img: birthday,
      desc: "We plan fun-filled birthday celebrations for all age groups. Our themes are customized to match the client's interests—whether it's cartoon-based for kids or elegant soirées for adults. From decorations and cakes to games and entertainment, we handle everything. Our focus is to make your special day joyful, colorful, and perfectly managed. Let’s make every birthday unforgettable with unique concepts and flawless execution."
    },
    {
      id: 4,
      title: "Cultural & Festive Events",
      img: cultural,
      desc: "Celebrate traditions and festivals in style with our expert event planning. We bring together art, music, and decor that capture the spirit of every festival. From Diwali and Holi events to community gatherings and cultural shows, our team handles all arrangements. We emphasize authenticity, creativity, and guest enjoyment. Each event becomes a joyful experience that connects people and culture beautifully."
    },
    {
      id: 5,
      title: "Concerts & Live Shows",
      img: concert,
      desc: "We manage concerts, DJ nights, and live performances with professional stage setup, lighting, and sound systems. Our team coordinates with artists, manages crowd control, and ensures a thrilling experience for attendees. We specialize in creating energetic atmospheres that keep audiences engaged from start to finish. Every performance is organized with top-notch production quality and safety measures."
    },
    {
      id: 6,
      title: "Exhibitions & Trade Shows",
      img: exhibition,
      desc: "We design and manage exhibitions that help businesses showcase their products effectively. From booth design to layout planning, branding, and logistics—we take care of it all. Our team ensures smooth flow, attractive presentation, and efficient coordination with exhibitors and visitors. We focus on maximizing brand visibility and creating professional networking opportunities. Every detail is managed for a successful showcase."
    },
    {
      id: 7,
      title: "Private Parties & Gatherings",
      img: privateparty,
      desc: "Whether it's an anniversary, engagement, or a small get-together, we create warm and stylish private events. We manage decor, music, catering, and ambiance to suit your taste. Our goal is to turn your personal moments into memorable celebrations. Every detail—from lighting to seating—is crafted for comfort and class. We make sure you and your guests enjoy every moment without any stress."
    },
    {
      id: 8,
      title: "Outdoor & Destination Events",
      img: outdoor,
      desc: "We specialize in planning outdoor and destination events that combine adventure with elegance. Be it a beach wedding, mountain retreat, or open-air concert, we manage all logistics, travel, and decor. Our team ensures a seamless experience from planning to execution. We bring creative setups that blend with natural beauty and make your event stand out. With expert coordination and flawless management, your destination dream becomes a reality."
    }
  ];

  return (
    <section id="Booking" className="py-10 px-18 text-center ">
      <h2 className="text-2xl font-medium  mb-8 font-serif ">Book Your Event</h2>
      <p className="text-xl mb-8 max-w-6xl font-light font-sans ">
        We create unforgettable experiences through expert planning and seamless execution.
From weddings and corporate meets to private parties and concerts, every event is crafted with perfection.
<br />
Our team manages every detail — décor, design, logistics, and coordination — so you can relax and enjoy.
Let us turn your vision into a beautiful and memorable celebration.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6">
        {projects.map((p) => (
          <div
            key={p.id}
            className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer" >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"/>
            <div className="absolute inset-0 bg-opacity-50 flex justify-center items-center opacity-0 group-hover:opacity-100 transition">
              <button
                onClick={() => setSelectedProject(p)}
                className="bg-amber-500 hover:bg-amber-600 text-black px-5 py-2 rounded-lg font-semibold"
              >
                View Details
              </button>
            </div>
            <h3 className="text-xl font-mono mt-4 mb-2">{p.title}</h3>
          </div>
            ))}
          </div>

      {selectedProject && (
        <div className="fixed inset-0 backdrop-blur-sm  bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl  w-full grid md:grid-cols-2">
            <img
              src={selectedProject.img}
              alt={selectedProject.title}
              className="w-full h-full object-cover rounded-l-2xl"
            />
            <div className="p-6 relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 text-gray-700 text-xl font-bold"
              >
                ×
              </button>
              <h3 className="text-2xl font-bold mb-3">{selectedProject.title}</h3>
              <p className="text-gray-700 mb-4 text-left">{selectedProject.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
