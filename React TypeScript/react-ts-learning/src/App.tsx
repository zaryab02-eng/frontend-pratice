import { useState } from "react";

const App = () => {
  type Product = {
    name: string;
    price: number | "";
    quantity: number;
  };

  const [product, setProduct] = useState<Product>({
    name: "",
    price: "",
    quantity: 5,
  });
  return (
    <>
      <h2>{product.name || "Laptop"}</h2>
      <h2>{product.price === "" ? 0 : product.price}</h2>
      <h2>{product.quantity}</h2>
      <button
        className="bg-green-400 p-1 hover:bg-green-600 hover:cursor-po rounded-2xl"
        onClick={() =>
          setProduct((prev) => ({ ...prev, quantity: prev.quantity + 1 }))
        }
      >
        Increase Quantity
      </button>
      <button
        className="bg-red-400 p-1 hover:bg-red-600 hover:cursor-po rounded-2xl"
        onClick={() =>
          setProduct((prev) => ({
            ...prev,
            quantity: prev.quantity > 0 ? prev.quantity - 1 : prev.quantity,
          }))
        }
      >
        Decrease Quantity
      </button>
      <input
        type="text"
        placeholder="Enter name here"
        className="border-2 border-black"
        value={product.name}
        onChange={(e) =>
          setProduct((prev) => ({
            ...prev,
            name: e.target.value === "" ? "" : e.target.value,
          }))
        }
      />
      <input
        type="number"
        placeholder="Enter number"
        className="border-2 border-black"
        value={product.price}
        onChange={(e) =>
          setProduct((prev) => ({
            ...prev,
            price: e.target.value === "" ? "" : Number(e.target.value),
          }))
        }
      />
    </>
  );
};

export default App;
