import { useState } from "react";
import ProductCard from "./ProductCard";

function App() {

  const [products] = useState([
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 },
  ]);

  return (
    <>
      <h1>Store</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          // fixed the props to match the ProductCard component
          name={product.name} 
          price={product.price}
        />
      ))}
    </>
  );
}

export default App;