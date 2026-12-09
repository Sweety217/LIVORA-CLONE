import { useState } from "react";
import {
  FiSearch,
  FiShoppingBag,
  FiHeart,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { BsPersonCircle } from "react-icons/bs";
import { NavLink } from "react-router-dom";

function Header() {
  const [addCart, setAddCart] = useState(0);

    const [mobileMenu, setMobileMenu] = useState(false);
    return(
        <>
        <div className="w-full fixed top-0 z-10 px-3 sm:px-5 md:px-8 bg-[#F8F3EA] text-[#171717] h-20 flex items-center justify-between">
          <NavLink to="/" className="flex items-center justify-center flex-col">
          <h1 className="font-['Playfair_Display'] text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.16em] leading-none text-[#302820]">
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
      <nav>
      <ul className="hidden md:flex px-5 md:px-8 pt-1 gap-5 lg:gap-10 text-base">
        <li>
          <NavLink to="/" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>Home</NavLink>
        </li>
        <li><NavLink to="/about" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>About</NavLink></li>
        <li><NavLink to="/products" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>Products</NavLink></li>
        <li><NavLink to="/services" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>Services</NavLink></li>
      </ul>
      </nav>
        <div className="flex gap-3 sm:gap-5 items-center">
            <button
              className="flex"
              aria-label="Search"
            >
              <FiSearch className="text-lg text-[#3B2D23]" />
            </button>
            <button
              className="hidden sm:flex"
              aria-label="Wishlist"
            >
              <FiHeart className="text-lg text-[#3B2D23]" />
            </button>
            <button
              className="relative"
              aria-label="Shopping cart"
            >
              <span className="text-[10px] w-4 text-[#F8F3EA] rounded-full bg-[#71523b] absolute bottom-4">{addCart}</span>
              <FiShoppingBag className="text-lg text-[#3B2D23]" />
            </button>
            <button
              className="hidden sm:flex"
              aria-label="person"
            >
              <BsPersonCircle className="text-lg text-[#3B2D23]" />

            </button>
          <button
            className="flex sm:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <FiX className="text-lg text-[#3B2D23]" /> : <FiMenu className="text-lg text-[#3B2D23]" />}
          </button>
        </div>
        </div>

     <div>
    {mobileMenu && (
  <nav className="fixed left-0 top-20 w-full h-[calc(100vh-5rem)] bg-[#fdf6ea] z-50 sm:hidden overflow-y-auto">
    <ul className="flex flex-col items-center px-5 md:px-8 pt-3 sm:pt-5 gap-5 lg:gap-10 text-base">
        <li>
          <NavLink to="/" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>Home</NavLink>
        </li>
        <li><NavLink to="/about" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>About</NavLink></li>
        <li><NavLink to="/products" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>Products</NavLink></li>
        <li><NavLink to="/services" className={({isActive})=> isActive ? "text-[#71523b]": "text-[#A4774E]"}>Services</NavLink></li>
      </ul>
  </nav>
    )}
    </div>
    </>
    )
}
export default Header;

   