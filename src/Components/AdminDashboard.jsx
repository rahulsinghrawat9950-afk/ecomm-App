import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Load products from localStorage
  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products"));
    if (storedProducts) {
      setProducts(storedProducts);
    }
  }, []);

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Add Product
  const handleAdd = () => {
    if (!name || !price) {
      alert("Enter all fields");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
    };

    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
  };

  // Delete Product
  const handleDelete = (id) => {
    const updated = products.filter((item) => item.id !== id);
    setProducts(updated);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };
return (
  <div className="dashboard">

    <h2>Admin Dashboard</h2>
    <button onClick={handleLogout}>Logout</button>

    {/* Add Product Section */}
    <div className="add-product">
      <h3>Add Product</h3>

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>

    {/* Product List Section */}
    <div className="product-list">
      <h3>Product List</h3>

      {products.length === 0 ? (
        <p>No Products Added</p>
      ) : (
        products.map((product) => (
          <div key={product.id} className="product-item">
            {product.name} - ₹{product.price}
            <button onClick={() => handleDelete(product.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>

  </div>
);
};

export default AdminDashboard;