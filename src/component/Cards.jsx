
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import { NavLink } from "react-router-dom";

function Cards({ product }) {
  const {id, thumbnail, title, category,discount, description,oldPrice, price } = product
  return (
    <>
    <NavLink to={`/product/${id}`}>
      <div className="group bg-[#F8F3EA] rounded-xl overflow-hidden border border-[#E8DED0] transition-all duration-300 hover:shadow-xl">
      <div className="relative bg-[#E8DED0] overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full aspect-4/4 object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-4 left-4 bg-[#3B2D23] text-[#F8F3EA] text-xs px-3 py-2 rounded-sm">
          NEW ARRIVAL
        </span>

        <button className="absolute top-3 right-4 bg-[#F8F3EA] p-2.5 rounded-full text-[#3B2D23] hover:bg-[#3B2D23] hover:text-white transition">
          <FiHeart size={19} />
        </button>
      </div>

      <div className="p-2 sm:p-4">

        <div className="flex justify-between items-center mb-2">
          <span className="text-xs tracking-widest uppercase text-[#A4774E]">
            {category}
          </span>

          <span className="flex items-center gap-1 text-xs text-[#776454]">
            {discount}%
          </span>
        </div>

        <h3 className="text-base sm:text-lg md:text-xl font-medium text-[#302820]">
          {title}
        </h3>

        <p className="text-sm text-[#776454] mt-2 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center gap-3 mt-2">
          <span className="text-base sm:text-lg md:text-xl font-semibold text-[#3B2D23]">
            ₹{price}
          </span>

          <span className="text-sm line-through text-[#998B7D]">
            ₹{oldPrice}
          </span>
        </div>

        <button className="w-full mt-5 flex items-center justify-center gap-2 bg-[#3B2D23] text-[#F8F3EA] py-3 rounded-md text-sm sm:text-base hover:bg-[#A4774E] transition-colors duration-300">
          <FiShoppingBag size={18} />
          Add to Cart
        </button>

      </div>
    </div>
    </NavLink>
    </>
  );
}

export default Cards;
