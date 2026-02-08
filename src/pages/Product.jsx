import { useDispatch } from "react-redux"
import { addToCart } from "../Redux/Reducer/cart"
function Product ({Data}) {
    const dispatch = useDispatch()
    const HandleAddToCart = (item) => {
        dispatch(addToCart(item)) }
    return <>
    <div className="grid grid-cols-3 mt-10 ml-20">     
    {
        Data.map((item) => {
            return <>
            <div key={item.id} className="mt-10">
                <img className="w-[400px] h-[400px] rounded-[20px] " src={item.photo} alt="" />
                <div className="flex gap-10">
                    <h1>{item.name}</h1>
                    <p>{item.price}</p>
                </div>
                <button  onClick={() => HandleAddToCart(item)} className="w-[100px] h-[40px] mt-3 ml-5 bg-blue-400 rounded-[10px] text-white  ">Add to cart</button>
            </div>
            </>
        })
    }
    </div>
   
    </>
}

export default Product