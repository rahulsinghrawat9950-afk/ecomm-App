import Header from "./Header"
import Footer from "./Footer"
import s24 from "../images/s24.jpg"
import iphone from "../images/iphone.jpg"
import nokia from "../images/nokia.jpg"
import { useNavigate } from "react-router-dom"
function Product(){
    const navigate=useNavigate();
    const handleAddTocart=()=>{
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        if(isLoggedIn=="true"){
            navigate("/cart");
        }
        else{
            alert("Please login First!");
            navigate("/login");
        }
    }
    return(
        <>
        <Header/>
        <div className="products">
            <div className="product">
           <img src={s24} alt="Samsung S24"/>
           <h3>Samsung S24</h3>
           <p>Rs. 80,000</p>
           <button onClick={handleAddTocart}>Add to Cart</button>

            </div>
       
       
            <div className="product">
           <img src={iphone} alt="iphone 1 pro max"/>
           <h3>Iphone 15 promax</h3>
           <p>Rs. 1,32,000</p>
           <button onClick={handleAddTocart}>Add to Cart</button>
          
            </div>
        
       
            <div className="product">
           <img src={nokia} alt="Nokia 436"/>
           <h3>Nokia 436</h3>
           <p>Rs. 700</p>
           <button onClick={handleAddTocart}>Add to Cart</button>

            </div>
        </div>
        <Footer/>
        </>
    )
}
export default Product