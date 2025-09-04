import React from 'react';

const InputDisplay = () => {
  const [input, setInput] = React.useState('');
  return (
    <div>
      <h1>Question 2: Input Display Component</h1>
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)}placeholder="Enter text.."/>
      <p>You typed: {input}</p>
    </div>
  );
}

export default InputDisplay;
