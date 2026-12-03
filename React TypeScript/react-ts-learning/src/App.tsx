function Product(props: { name: string; price: number }) {
  return (
    <>
      <h2>{props.name}</h2>
      <h2>{props.price}</h2>
    </>
  );
}

const App = () => {
  return <Product name="Laptop" price={50000} />;
};

export default App;
