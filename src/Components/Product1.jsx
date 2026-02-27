import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import axios from "axios";

function Product1() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch API products
    axios.get("https://dummyjson.com/products/category/sports-accessories?limit=10")
      .then(res => {
        const apiProducts = res.data.products;

        // 🔹 Get admin-added products from localStorage
        const adminProducts = JSON.parse(localStorage.getItem("products")) || [];

        // 🔹 Merge API products + admin products
        setProducts([...apiProducts, ...adminProducts]);
      })
      .catch(err => {
        console.error("Error fetching products:", err);
      });
  }, []);

  const handleAddToCart = (product) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existingIndex = cart.findIndex(item => item.id === product.id);

      if (existingIndex !== -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      navigate("/cart");
    } else {
      alert("Please login First!");
      navigate("/login");
    }
  };

  return (
    <>
      <Header />
      <section className="products">
        {products.map((p) => (
          <div className="product" key={p.id}>
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <p>Category: {p.category || "Admin Added"}</p>
            <p>Price: ${p.price}</p>
            <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </section>
      <Footer />
    </>
  );
}

export default Product1;