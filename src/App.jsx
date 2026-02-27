import {HashRouter, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Product1 from "./Components/Product1";
import Login from "./Components/Login";
import Cart from "./Components/Cart";
import Signup from "./Components/Signup";
import ProtectedAdminRoute from "./Components/ProtectedAdminRoute";
import AdminDashboard from "./Components/AdminDashboard";

import Header from "./Components/Header";
import AdminLogin from "./Components/Adminlogin";

function App() {
  return (
    <HashRouter>

      {/* ✅ Header visible on all pages */}
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product1 />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ Admin Login */}
        <Route path="/admin-login" element={<AdminLogin/>} />

        {/* ✅ Protected Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />
      </Routes>
    </HashRouter>
  );
}

export default App;