import { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  return (
    <div className="flex flex-col items-center ">
      <h2>{name || "Product Name"}</h2>
      <input
        type="text"
        className="border placeholder:text-black"
        placeholder="Enter here"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
};

export default App;
