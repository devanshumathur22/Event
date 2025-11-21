import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="text-gray-900 py-10 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">          
        <div>
          <h3 className="text-2xl font-bold">EVENTS</h3>
          <p className="mt-4 text-gray-700">
            As a passionate event management company, we specialize in planning 
            and executing unforgettable experiences. From weddings and corporate 
            events to private celebrations, our team ensures every moment is 
            beautifully designed, perfectly managed, and truly memorable.
          </p>
        </div>       
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Quick Links</h3>
          <ul className="space-y-2 text-gray-700">
            <li><a href="#Home" className="hover:text-amber-500">Home</a></li>
            <li><a href="#About" className="hover:text-amber-500">About Us</a></li>
            <li><a href="#Client Review" className="hover:text-amber-500">Client Review</a></li>
            <li><a href="#Our Signature Events" className="hover:text-amber-500">Our Signature Events</a></li>
            <li><a href="#Gallery" className="hover:text-amber-500">Gallery</a></li>
            <li><a href="#Booking" className="hover:text-amber-500">Booking</a></li>
            <li><a href="#Contact" className="hover:text-amber-500">Contact</a></li>
          </ul>
        </div>       

        {/* Event Types */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Event Types</h3>
          <ul className="space-y-2 text-gray-700">
            <li>Weddings & Receptions</li>
            <li>Corporate Events</li>
            <li>Birthday Celebrations</li>
            <li>Concerts & Festivals</li>
          </ul>
        </div>        

        {/* Social Media */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Follow Us</h3>
          <div className="flex gap-6 text-2xl text-gray-700">
            <a href="#" className="hover:text-amber-500">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-amber-500">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-amber-500">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-600 mt-10 text-sm">
        © {new Date().getFullYear()} EventX Management. All rights reserved.
      </div>
    </footer>
  );
}
