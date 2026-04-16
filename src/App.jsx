import { useState } from 'react';
import './App.css';
import Sort from './Sort';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Sort />
    </>
  );
}

export default App;
