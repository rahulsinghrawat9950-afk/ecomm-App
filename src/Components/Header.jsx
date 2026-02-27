import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const name = localStorage.getItem("username");
  const adminName = localStorage.getItem("adminName");
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("adminName");
    localStorage.removeItem("isAdmin");
    navigate("/");
  };

  const handleAdminClick = () => {
    if (isAdmin) {
      navigate("/admin");        // ✅ Correct route
    } else {
      navigate("/admin-login");  // ✅ Correct route
    }
  };

  return (
    <header style={{ padding: "15px", background: "black" }}>
      <h1>🛍 KL University Shop</h1>

      <nav style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>

        {/* Admin Button */}
        <button
          onClick={handleAdminClick}
          style={{
            backgroundColor: "blue",
            color: "white",
            border: "none",
            padding: "6px 12px",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          {isAdmin ? "Admin Dashboard" : "Admin Login"}
        </button>

        {/* Logout Button */}
        {(name || isAdmin) && (
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "red",
              color: "white",
              border: "none",
              padding: "6px 12px",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            Logout
          </button>
        )}
      </nav>

      <div style={{ marginTop: "10px", fontWeight: "bold" }}>
        {isAdmin
          ? `Welcome, Admin ${adminName || ""}`
          : name
          ? `Welcome, ${name}`
          : "Welcome, Guest"}
      </div>
    </header>
  );
}

export default Header;