import { useState, useEffect } from "react";

function Products() {
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


//Common fn to fetch products, can be used in useEffect and on button click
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

  //Autorun on page load using useEffects
    useEffect(()=> {
        fetchProducts();
    }, []);
  return (
    <div>
      <h2>Product List</h2>

      {/* Button to trigger API */}
      <button onClick={fetchProducts}>Load Products</button>

      {/* Loading State */}
      {loading && <p>Loading...</p>}

      {/* Error State */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      
        <ul>
          {productList.map((product) => (
            <li key={product.id}>{product.title}</li>
          ))}
        </ul>
    
    </div>
  );
}

export default Products;