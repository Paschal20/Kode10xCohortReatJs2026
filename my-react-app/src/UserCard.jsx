import { useState } from "react";
export const UserCard = ({ children }) => {
  const [inputValue, setInputValue] = useState(""); // Tracks typing
  const [bgColor, setBgColor] = useState(""); // Tracks the applied color

  const handleSubmit = (e) => {
    e.preventDefault();
    setBgColor(inputValue); // Only update background on submit
  };

  return (
    <div style={{ backgroundColor: bgColor, padding: "20px" }}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Change Color</button>
      </form>
      <div>{children}</div>
    </div>
  );
};
