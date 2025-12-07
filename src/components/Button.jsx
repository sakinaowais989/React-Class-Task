import React from "react";
function Button() {
    const handleClick = () => {
        alert ("hello World!");
    };
return(
<button onClick={handleClick}>Click Me</button>
  );
}
export default Button;
