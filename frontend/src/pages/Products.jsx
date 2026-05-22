import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    try {

      const res = await API.get("/products");

      setProducts(res.data.products);

    } catch (error) {

      console.log(error);

    }
  };

  const addToCart = async (productId) => {

    try {

      const token = localStorage.getItem("token");

      await API.post(
        "/cart",
        {
          productId,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Added To Cart");

    } catch (error) {

      alert(error.response.data.message);

    }
  };

  return (
    <div>

      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>Products</h1>

        {
          products.map((product) => (

            <div
              key={product.id}
              style={{
                border: "1px solid gray",
                padding: "20px",
                marginBottom: "20px",
              }}
            >

              <h2>{product.name}</h2>

              <p>{product.description}</p>

              <h3>₹ {product.price}</h3>

              <button
                onClick={() => addToCart(product.id)}
              >
                Add To Cart
              </button>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Products;
