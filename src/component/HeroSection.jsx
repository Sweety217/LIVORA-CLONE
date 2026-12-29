import livoraHeroImg from "../../public/images/livoraHeroImg.jpg";

function HeroSection() {
    return(
    <>
    <div className="w-full h-120 sm:h-150 md:h-170 relative">
    <img src={livoraHeroImg} alt="" className="w-full h-full" />
    <div className=" absolute inset-0 bg-black/10"></div>
    <div className="absolute left-0 top-28 sm:top-44 bg-white/65 backdrop-blur-xs sm:backdrop-blur-sm p-5 flex flex-col gap-2 sm:gap-3 rounded-e-xl">
    <h2 className="max-w-sm text-xl sm:text-2xl md:text-4xl text-[#54402b]">Curate Your Sanctuary. Find pieces that tell your story.</h2>
    <p className="max-w-sm text-sm sm:text-base text-[#5B4938]">Discover a world of artisanal decor, sustainable furniture, and unique finds for the modern home.</p>
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 items-start sm:items-center">
    <button className="px-4 sm:px-5 py-2 sm:py-3 text-[#D6D6D6] bg-[#54402b] text-sm rounded-full btnBg cursor-pointer">Explore The Collection</button>
    <button className="px-4 sm:px-5 py-2 sm:py-3 hover:text-[#D6D6D6] hover:bg-[#54402b] text-sm rounded-full border border-[#8c6c4a] cursor-pointer text-[#54402b]">Book a Consultation</button>
    </div>
    </div>
    </div>
    </>
    )
}
export default HeroSection;