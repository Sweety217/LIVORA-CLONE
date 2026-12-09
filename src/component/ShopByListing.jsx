import { useParams } from "react-router-dom";
import products from "../Data/products.json";
import Cards from "./Cards";

function ShopByListing() {
    const {category} = useParams();
    const filterProducts = products.filter((item)=> item.category === category);
    return(
        <>
        <div className="mt-20 max-w-7xl m-auto">
            <h2 className="text-3xl font-bold py-5 capitalize">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {
                filterProducts.map((item)=>(
                   <Cards key={item.id} product={item} />
                ))
            }
            </div>
        </div>
        </>
    )
}

export default ShopByListing;