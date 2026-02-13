import React, { useState } from 'react'; // Ensure { useState } is here!

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div style={{ textAlign: 'center', marginTop: '50px', color: 'black' }}>
        <h2>Counter: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Add 1</button>
        <button onClick={() => setCount(count -1)}>Remove 1</button>
      </div>
    </>
  );
}

export default App;