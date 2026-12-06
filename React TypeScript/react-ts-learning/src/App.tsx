// import { useState } from "react";
// const App = () => {
//   const [count, setCount] = useState(0);
//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={() => setCount((prev) => prev + 1)}>Add</button>
//       <button onClick={() => setCount((prev) => Math.max(0, prev - 1))}>
//         decrease
//       </button>
//       <button onClick={() => setCount(0)}>reset</button>
//     </>
//   );
// };

// export default App;
import { useState } from "react";
const App = () => {
  const [name, setName] = useState("Laptop");
  const [quantity, setQuantity] = useState(0);
  const [availability, setAvailability] = useState(true);

  return (
    <>
      <h2>{name}</h2>
      {quantity > 0 && <p>Product is in stock</p>}
      <h2>{availability === true ? `Available` : `Out of stock`}</h2>
      <button onClick={() => setName("Keyboard")}>Change</button>
      <button onClick={() => setAvailability((prev) => !prev)}>
        Toggle Availability
      </button>
      <button onClick={() => setQuantity((prev) => prev + 1)}>
        Increase Stock
      </button>
      <button onClick={() => setQuantity((prev) => Math.max(0, prev - 1))}>
        Decrease Stock
      </button>
    </>
  );
};

export default App;
