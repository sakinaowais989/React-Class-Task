function FruitList() {
  const fruits = ["Apple", "Banana", "Mango", "Orange"];

  return (
    <div style={{
      backgroundColor: "#EBDEF0",
      padding: "20px",
      width: "60%",
      margin: "30px auto",
      borderRadius: "10px"
    }}>
      <h3>Fruits List:</h3>
      <ul>
        {fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
      </ul>
    </div>
  );
}

export default FruitList;
