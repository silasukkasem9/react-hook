import React, { useState } from 'react';

const Calculate = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(0);

  // Helper function to ensure we are working with numbers
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  const add = () => setResult(n1 + n2);
  const subtract = () => setResult(n1 - n2);
  const multiply = () => setResult(n1 * n2);
  const divide = () => {
    if (n2 === 0) {
      setResult("Error (Div by 0)");
    } else {
      setResult(n1 / n2);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Calculator</h1>
      
      <input 
        type='number' 
        value={num1} 
        onChange={(e) => setNum1(e.target.value)}
        placeholder='Enter Num1'
      />
      <input 
        type='number' 
        value={num2} 
        onChange={(e) => setNum2(e.target.value)}
        placeholder='Enter Num2'
      />

      <div style={{ marginTop: '10px' }}>
        <button onClick={add}>+</button>
        <button onClick={subtract}>-</button>
        <button onClick={multiply}>*</button>
        <button onClick={divide}>/</button>
      </div>

      <h3>Result: {result}</h3>
    </div>
  );
};

export default Calculate;