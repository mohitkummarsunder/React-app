import { useState } from "react";

function Product() {
  const [productList, setProductList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = () => {
    setLoading(true);
    setError(null);

    fetch("https://dummyjson.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProductList(data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  return (
    <div>
      <h2>Product List</h2>

      {/* Button to trigger API */}
      <button onClick={fetchProducts}>Load Products</button>

      {/* Loading State */}
      {loading && <p>Loading...</p>}

      {/* Error State */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Data Display */}
      {productList && (
        <ul>
          {productList.map((product, index) => (
            <li key={index}>{product.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Product;