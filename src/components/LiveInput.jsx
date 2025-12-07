import { useState } from "react";

function LiveInput() {
  const [text, setText] = useState("");

  return (
    <div style={{
      backgroundColor: "#FADBD8",
      padding: "20px",
      width: "60%",
      margin: "30px auto",
      borderRadius: "10px",
      textAlign: "center"
    }}>
      <input 
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px", width: "70%", fontSize: "16px" }}
      />
      <h3>You typed: {text}</h3>
    </div>
  );
}

export default LiveInput;
