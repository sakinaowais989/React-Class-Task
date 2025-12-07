import { useState } from "react";

function AddFruit() {
  const [input, setInput] = useState("");
  const [fruits, setFruits] = useState(["Apple", "Banana"]);

  const addFruit = () => {
    if(input.trim() !== "") {
      setFruits([...fruits, input]);
      setInput("");
    }
  };

  return (
    <div style={{
      backgroundColor: "#D6EAF8",
      padding: "20px",
      width: "60%",
      margin: "30px auto",
      borderRadius: "10px",
      textAlign: "center"
    }}>
      <h3>Add a new fruit:</h3>
      <input 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter fruit name"
        style={{ padding: "8px", fontSize: "16px", marginRight: "10px" }}
      />
      <button 
        onClick={addFruit} 
        style={{ padding: "8px 12px", cursor: "pointer" }}
      >
        Add
      </button>

      <ul style={{ marginTop: "15px" }}>
        {fruits.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
    </div>
  );
}

export default AddFruit;
