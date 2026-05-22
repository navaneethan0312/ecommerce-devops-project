import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Admin() {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");

  const createProduct = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.post(
        "/products",
        {
          name,
          description,
          price,
          stock,
          category,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);

    } catch (error) {

      alert(error.response.data.message);

    }
  };

  return (
    <div>

      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>Admin Dashboard</h1>

        <input
          type="text"
          placeholder="Product Name"
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Stock"
          onChange={(e) => setStock(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Category"
          onChange={(e) => setCategory(e.target.value)}
        />

        <br /><br />

        <button onClick={createProduct}>
          Create Product
        </button>

      </div>

    </div>
  );
}

export default Admin;
