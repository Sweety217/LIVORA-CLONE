import { NavLink } from "react-router-dom";
import newArrivalsImg1 from "../../public/images/newArrivalsImg1.webp";
import chairsImg1 from "../../public/images/chairsImg1.webp";
import sofasImg1 from "../../public/images/sofasImg1.webp";
import bestSellersImg1 from "../../public/images/bestSellersImg1.webp";
import upto60OffImg1 from "../../public/images/upto60OffImg1.webp";

function ShopByCollection() {
    return(
        <>
        <section className="py-5 px-4 max-w-7xl m-auto">
       <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
         <NavLink to="/shop/new-arrivals" className="relative">
            <img src={newArrivalsImg1} alt="new arrival img" className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black/20 h-60 sm:h-72 md:h-80 lg:h-96 rounded-lg"></div>
            <span className="absolute inset-0 flex items-center justify-center text-base sm:text-lg md:text-xl lg:text-2xl text-white">New Arrivals</span>
        </NavLink>
        <NavLink to="/shop/chairs" className="relative">
            <img src={chairsImg1} alt="chair img" className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black/20 h-60 sm:h-72 md:h-80 lg:h-96 rounded-lg"></div>
            <span className="absolute inset-0 flex items-center justify-center text-base sm:text-lg md:text-xl lg:text-2xl text-white">Chairs</span>
        </NavLink>
       </div>
        <div className="py-5 relative">
            <NavLink to="/shop/sofas">
            <img src={sofasImg1} alt="" className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black/20 h-60 sm:h-72 md:h-80 lg:h-96 rounded-lg"></div>
            <span className="absolute inset-0 flex items-center justify-center text-base sm:text-lg md:text-xl lg:text-2xl text-white">Sofas</span>
        </NavLink>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <NavLink to="/shop/best-sellers" className="relative">
            <img src={bestSellersImg1} alt="" className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black/20 h-60 sm:h-72 md:h-80 lg:h-96 rounded-lg"></div>
            <span className="absolute inset-0 flex items-center justify-center text-base sm:text-lg md:text-xl lg:text-2xl text-white">Best Sellers</span>
        </NavLink>
        <NavLink to="/shop/upto-60-off" className="relative">
            <img src={upto60OffImg1} alt="" className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg" />
         <div className="absolute inset-0 bg-black/20 h-60 sm:h-72 md:h-80 lg:h-96 rounded-lg"></div>
            <span className="absolute inset-0 flex items-center justify-center text-base sm:text-lg md:text-xl lg:text-2xl text-white">upto 60% off</span>
        </NavLink>
        </div>
        </section>
        </>
    )
}
export default ShopByCollection;