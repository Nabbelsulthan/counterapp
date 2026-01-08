
import {  useState } from 'react';
import './App.css';

function App() {

  const [count , setCount] = useState(0)

  const handleIncrement = ()=>{
     setCount(prevCount => prevCount + 1)
  }

  const handleDecrement = ()=>{
      setCount(prevCount => prevCount - 1)
  }


  return (
    <div className="counter">
     <h1>Counter App</h1>
     <br></br>
     <label>count: {count}</label>
    <br></br>
<br></br>
    <div>
     <button onClick={handleIncrement}>Increment</button>
     <button onClick={handleDecrement}>Decrement</button>
    </div>
  
    </div>
  );
}

export default App;
