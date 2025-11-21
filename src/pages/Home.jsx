import r from "../assets/image/r.jpg";
import l from "../assets/image/l.jpg";
import b from "../assets/image/b.jpg"
export default function Home() {
  return (
    <section id="Home" className="py-20 px-6 mt-14 bg-gray-50">
      <div className="max-w-6xl mx-auto lg:flex items-center gap-12">
        <div className="lg:w-1/2 mb-8 lg:mb-0">
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="text-gray-700 text-lg">
           We specialize in creating unforgettable experiences through meticulous planning and seamless execution.
From weddings and corporate events to private parties, every celebration is crafted with love, attention to detail, and creativity.
Our team works closely with clients to understand their vision and bring it to life.
Every aspect, from décor to logistics, is managed with precision.
We ensure that each event reflects the personality and style of our clients.
Our professional staff coordinates catering, entertainment, and guest services flawlessly.
We focus on creating moments that leave lasting memories for everyone.
No detail is too small; every element is thoughtfully designed and executed.
With our expertise, every celebration becomes a truly remarkable and cherished experience.
          </p>
        </div>
        <div className="lg:w-1/2 relative">
          <img
            src={r}
            alt=""
            className="w-full h-96 object-cover rounded-2xl shadow-lg"/>
          <img
            src={l}
            alt="About corner"
            className="w-56 h-32 object-cover rounded-xl shadow-lg absolute -top-6 -right-6 border-4 "/>
            <img
            src={b}
            alt=""
            className="w-52  h-32 object-cover rounded shadow-lg absolute -bottom-6 -left-6 border-4 " />
        </div>
      </div>
    </section>
  );
}
