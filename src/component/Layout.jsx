import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Layout() {
    return(
        <>
        <Header />
        <div className="mt-20">
            <Outlet />
        </div>
        <Footer />
        </>
    )
}
export default Layout;