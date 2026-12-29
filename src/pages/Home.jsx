import HeadingSection from "../component/HeadingSection";
import HeroSection from "../component/HeroSection"
import ShopByCollection from "../component/ShopByCollection";

function Home() {
    return(
        <>
        <HeroSection />
        <HeadingSection title="Witness Your Home Come to Life." description="Why let ordinary pieces dim the sparkle of your home? Celebrate your home with décor crafted by thoughtful design, premium materials, and skilled craftsmanship. Our team perfects every detail to turn your shopping journey into a delightful discovery." />
        <ShopByCollection />
        </>
    )
}
export default Home;