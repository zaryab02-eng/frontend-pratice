import { useState } from "react";

const App = () => {
  const [price, setPrice] = useState(0);
  return (
    <div className="flex flex-col items-center ">
      <h2>{price || "Enter Number"}</h2>
      <input
        type="text"
        className="border placeholder:text-black"
        placeholder="Enter here"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />
    </div>
  );
};

export default App;
