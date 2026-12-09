import { useParams } from "react-router-dom";
import products from "../Data/products.json";

function ProductDetail() {
    const {id} = useParams();
    const filterDetails = products.find((item)=> item.id === Number(id));
    return(
        <>
        <div className="">
            <img src={filterDetails.thumbnail} alt="" />
        </div>
        </>
    )
}
export default ProductDetail;