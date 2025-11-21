import React from "react";

export default function Contact() {
  return (
    <section id="Contact" className=" px-8 py-20">      
        <h2 className="text-3xl text-center font-bold font-serif mb-12">Contact Us</h2> 
        <div className="lg:flex">                 
          <div className="text-gray-800 text-center lg:w-1/2">
            <p className="gap-3 mb-4">
              📧 xyz@gmail.com
            </p>
            <p className=" gap-3 mb-4 ">
              📞 +91 9876544488
            </p>
            <p className=" gap-3 mb-4 ">
              📍 Jaipur, Rajasthan
            </p>           
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18..."
                className="w-full h-64 flex rounded-2xl"
                allowFullScreen=""
                loading="lazy"
              ></iframe>             
          </div>          
          <div className="lg:w-1/2 ">
            <form action="http://localhost:5170/contact" method="POST" className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl border border-gray-300 outline-none"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl border border-gray-300 outline-none"
                required
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl border border-gray-300 outline-none"
                required
              ></textarea>
              <div className="flex justify-center">

              
              <button
                type="submit"
                className="px-20  bg-emerald-500 cursor-pointer text-white font-bold py-4 rounded-xl shadow-lg">
                Send Message 
              </button>
              </div>
            </form>
            </div>
            </div> 
       
  
      
    </section>
  );
}
