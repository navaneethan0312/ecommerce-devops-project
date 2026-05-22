import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logoutUser = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (
    <div
      style={{
        padding: "20px",
        background: "black",
      }}
    >

      <Link
        to="/products"
        style={{
          color: "white",
          marginRight: "20px",
        }}
      >
        Products
      </Link>

      <Link
        to="/cart"
        style={{
          color: "white",
          marginRight: "20px",
        }}
      >
        Cart
      </Link>

      <Link
        to="/orders"
        style={{
          color: "white",
          marginRight: "20px",
        }}
      >
        Orders
      </Link>

      <button onClick={logoutUser}>
        Logout
      </button>

    </div>
  );
}

export default Navbar;
