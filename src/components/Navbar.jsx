import { useState } from "react";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navbar = [
    { name: "Home", path: "#Home" },
    { name: "About Us", path: "#About Us" },
    { name: "Our Signature Events", path: "#Our Signature Events" },
    { name: "Booking", path: "#Booking" },
     { name: "Gallery", path: "#Gallery" },
    { name: "Contact", path: "#Contact" },
  ];
  return (
    <nav id="navbar" className="fixed bg-transparent  top-0 left-0 w-full z-50 text-gray-700  shadow">
    <div className="flex px-80 gap-28 md:px-72 sm:px-36 text-yellow-100">
     <h1 className="">Phone no.9876543210</h1>
     <p>social Links</p>
    </div>
      <div className="flex justify-between items-center px-6 py-4 md:px-12 text-yellow-500">
        <h1 className="font-serif font-extrabold text-2xl text-gray-800">EVENTS</h1>
        <ul className="hidden md:flex items-center gap-10 font-mono">
          {navbar.map((item, index) => (
            <li key={index}>
              <a
                href={item.path}
                className="text-xl font-serif font-bold hover:text-amber-700"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
          <div className="w-6 h-0.5 bg-black mb-1"></div>
          <div className="w-6 h-0.5 bg-black mb-1"></div>
          <div className="w-6 h-0.5 bg-black"></div>
        </div>
      </div>
      {open && (
        <ul className="flex flex-col items-center gap-6 md:hidden py-4">
          {navbar.map((item, index) => (
            <li key={index}>
              <a
                href={item.path}
                className="text-xl hover:text-amber-700"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
    
  );
}
