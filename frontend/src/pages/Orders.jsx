import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.get(
        "/orders/history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data.orders);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div>

      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>Orders</h1>

        {
          orders.map((order) => (

            <div
              key={order.id}
              style={{
                border: "1px solid gray",
                padding: "20px",
                marginBottom: "20px",
              }}
            >

              <h2>Order #{order.id}</h2>

              <h3>Total: ₹ {order.totalPrice}</h3>

              <p>Status: {order.status}</p>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Orders;
