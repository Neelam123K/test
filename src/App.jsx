import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Counter from './Compnents/Counter.jsx';
import InputDisplay from './Compnents/InputDisplay.jsx';
import ToggleVisibility from './Compnents/ToggleVisibility.jsx';
import ColorChanger from './Compnents/ColorChanger.jsx';
import Greeting from './Compnents/Greeting.jsx';
import ProductCart from './Compnents/ProductCart.jsx';
import Button from './Compnents/Button.jsx';
const App = () => {
  
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Counter />} />
          <Route path='/input' element={<InputDisplay />} />
          <Route path='/toggle' element={<ToggleVisibility />} />
          <Route path="/color" element={<ColorChanger />} />
          <Route path='/greeting' element={<Greeting name="Neelam" age={22} />} />
          <Route path='/cart' element={<ProductCart title="Laptop" price={999} inStock={true}/>} />
          <Route path="/button" element={<Button text="Click Me" color="lightblue" onClick={() => alert('Button Clicked!')} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
