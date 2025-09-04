import React from 'react';

const ToggleVisibility = () => {
  const [isVisible, setIsVisible] = React.useState(true);
  return (
    <div>
      <h1>Question 3: Toggle Visibility Component</h1>
      <button onClick={() => setIsVisible(!isVisible)}>Toggle Visibility</button>
      {isVisible && <p>This text appears and disappears!</p>}
    </div>
  );
}

export default ToggleVisibility;
