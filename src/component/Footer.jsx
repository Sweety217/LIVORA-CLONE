
import {
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiArrowRight,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <>
    <footer className="bg-[#302820] text-[#F8F3EA] w-full px-5 sm:px-8 lg:px-16 py-8 md:py-10">
      <div className="pb-6 md:pb-8 flex flex-col md:flex-row justify-between gap-6 md:gap-8 md:items-center border-b border-[#776454]">
          <div>
            <p className="text-[#A4774E] text-xs sm:text-sm uppercase tracking-[3px] mb-2 sm:mb-3">
              Stay Inspired
            </p>
            <h2 className="font-['Playfair_Display'] text-xl sm:text-2xl md:text-3xl lg:text-4xl">
              Make Room for Beautiful Living.
            </h2>
            <p className="text-[#D4C1AC] mt-2 sm:mt-3 text-sm">
              Subscribe to receive updates, offers and interior inspiration.
            </p>
          </div>

          <form className="flex w-full lg:max-w-md border-b border-[#D4C1AC] pb-2 sm:pb-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="bg-transparent outline-none w-full text-xs sm:text-sm text-[#F8F3EA] placeholder:text-[#D4C1AC]"
            />
            <button type="submit" aria-label="Subscribe">
              <FiArrowRight className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#A4774E] hover:translate-x-1 transition-transform" />
            </button>
          </form>
      </div>

      <div className="pt-6 md:pt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
             <NavLink to="/" className="flex items-start flex-col">
          <h1 className="font-['Playfair_Display'] text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.16em] leading-none text-[#F8F3EA]">
        LIVORA
        </h1>
      <div className="flex items-center gap-2 mt-1">
        <span className="w-2 sm:w-5 h-px bg-[#A4774E]"></span>

        <span className="font-['Inter'] text-[9px] sm:text-[10px] font-medium tracking-[0.25em] text-[#A4774E]">
          FURNITURE & LIVING
        </span>

        <span className="w-2 sm:w-5 h-px bg-[#A4774E]"></span>
      </div>
      </NavLink>
            <p className="text-[#D4C1AC] text-sm leading-6 sm:leading-7 mt-2 sm:mt-4 w-full sm:max-w-xs">
              Thoughtfully designed furniture that brings comfort, elegance
              and timeless beauty into your everyday life.
            </p>

            <div className="flex gap-2 sm:gap-4 mt-3 sm:mt-5">
              <a href="#" aria-label="Instagram" className="text-[#D4C1AC] hover:text-[#A4774E] transition">
                <FiInstagram className="text-base sm:text-lg md:text-xl" />
              </a>
              <a href="#" aria-label="Facebook" className="text-[#D4C1AC] hover:text-[#A4774E] transition">
                <FiFacebook className="text-base sm:text-lg md:text-xl" />
              </a>
              <a href="#" aria-label="YouTube" className="text-[#D4C1AC] hover:text-[#A4774E] transition">
                <FiYoutube className="text-base sm:text-lg md:text-xl" />
              </a>
            </div>
          </div>

          <div className="flex justify-between gap-10 items-start footerCol">
          <div>
            <h3 className="text-base font-semibold mb-3 sm:mb-4">Shop</h3>
            <ul className="space-y-4 text-sm text-[#D4C1AC]">
                  <li>
          <NavLink to="/" className={({isActive})=> isActive ? "text-[#A4774E]": "text-[#D4C1AC]"}>Home</NavLink>
        </li>
        <li><NavLink to="/about" className={({isActive})=> isActive ? "text-[#A4774E]": "text-[#D4C1AC]"}>About</NavLink></li>
        <li><NavLink to="/products" className={({isActive})=> isActive ? "text-[#A4774E]": "text-[#D4C1AC]"}>Products</NavLink></li>
        <li><NavLink to="/services" className={({isActive})=> isActive ? "text-[#A4774E]": "text-[#D4C1AC]"}>Services</NavLink></li>
            </ul>
            
          </div>

          <div>
            <h3 className="text-base font-semibold mb-3 sm:mb-4">Company</h3>
            <ul className="space-y-4 text-sm text-[#D4C1AC]">
              <li><a href="/about" className="hover:text-[#A4774E] transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-[#A4774E] transition">Contact Us</a></li>
              <li><a href="/faq" className="hover:text-[#A4774E] transition">FAQs</a></li>
              <li><a href="#" className="hover:text-[#A4774E] transition">Our Story</a></li>
              <li><a href="#" className="hover:text-[#A4774E] transition">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-3 sm:mb-4">Get In Touch</h3>
            <ul className="space-y-5 text-sm text-[#D4C1AC]">
              <li className="flex items-start gap-2 sm:gap-3">
                <FiMapPin className="text-[#A4774E] text-base md:text-lg shrink-0 mt-1" />
                <span>123 Design Street, Kolkata, India</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <FiPhone className="text-[#A4774E] text-base md:text-lg shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <FiMail className="text-[#A4774E] text-base md:text-lg shrink-0" />
                <span>hello@livora.com</span>
              </li>
            </ul>
          </div>
          </div>
        </div>

        <div className="border-t border-[#776454] mt-6 sm:mt-8 pt-5 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-5">
          <p className="text-xs text-[#D4C1AC] text-center">
            © {new Date().getFullYear()} LIVORA Furniture & Living. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-xs text-[#D4C1AC]">
            <a href="#" className="hover:text-[#A4774E] transition">Privacy Policy</a>
            <a href="#" className="hover:text-[#A4774E] transition">Terms & Conditions</a>
            <a href="#" className="hover:text-[#A4774E] transition">Shipping Policy</a>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}

export default Footer;
