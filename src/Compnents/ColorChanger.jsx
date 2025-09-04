import React ,{useState}from 'react';

const ColorChanger = () => {
  // white → red → blue → green
  const color = ["white","red", "blue", "green"];
  const [index, setIndex] = useState(0);
  const handleChangeColor = () => {
    const nextIndex = (index + 1) % color.length;
    setIndex(nextIndex);
    document.body.style.backgroundColor = color[nextIndex];
  }
  return (
    <div>
      <h1>Question 4: Color Changer Component</h1>
      <button onClick={handleChangeColor}>Change Color</button>
    </div>
  );
}

export default ColorChanger;
