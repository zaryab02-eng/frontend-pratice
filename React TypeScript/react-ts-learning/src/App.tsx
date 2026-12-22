import { useState } from "react";

const App = () => {
  const [price, setPrice] = useState<number | "">("");
  return (
    <div className="flex flex-col items-center ">
      <h2>{price === "" ? "Enter Number" : price}</h2>
      <input
        type="number"
        placeholder="Enter Price"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value === "" ? "" : Number(e.target.value))
        }
      />
      <button
        className="bg-blue-400 text-white py-0.5 px-2 rounded-2xl border-2 border-black"
        onClick={() => setPrice("")}
      >
        CLEAR
      </button>
    </div>
  );
};

export default App;
