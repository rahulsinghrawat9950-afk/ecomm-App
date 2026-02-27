import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");


    navigate("/Login");
  }, [navigate]);

  return null;
};

export default Logout;