import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Cart() {

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {

    fetchCart();

  }, []);

  const fetchCart = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCartItems(res.data.cartItems);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div>

      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>Cart</h1>

        {
          cartItems.map((item) => (

            <div
              key={item.Product.id}
              style={{
                border: "1px solid gray",
                padding: "20px",
                marginBottom: "20px",
              }}
            >

              <h2>{item.Product.name}</h2>

              <p>Quantity: {item.quantity}</p>

              <h3>₹ {item.Product.price}</h3>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Cart;
