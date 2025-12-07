function Greeting({ name }) {
  return (
    <div style={{
      backgroundColor: "#D6EAF8",
      margin: "20px auto",
      padding: "15px",
      width: "60%",
      borderRadius: "8px",
      textAlign: "center",
      fontSize: "20px"
    }}>
      Hello {name}! 
    </div>
  );
}

export default Greeting;
