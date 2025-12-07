import { useState } from "react";

function ToggleText() {
  const [show, setShow] = useState(false);

  return (
    <div style={{
      backgroundColor: "#D5F5E3",
      padding: "20px",
      width: "60%",
      margin: "30px auto",
      borderRadius: "10px",
      textAlign: "center"
    }}>
      <button 
        onClick={() => setShow(!show)}
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        {show ? "Hide Paragraph" : "Show Paragraph"}
      </button>
      {show && <p style={{ marginTop: "15px" }}>This is a toggle paragraph. Click the button to hide me!</p>}
    </div>
  );
}

export default ToggleText;
