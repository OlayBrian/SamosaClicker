import './App.css';
import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  var [multiplyer, setMultiplyer] = useState(1);

  const updateCount = () => setCount(count + multiplyer);


  return (
    <div className="App">
      <div className = "header">
        <h1>Samosa Selecter</h1>
        <h2>Count: {count}</h2>
        <img className = "samosa" src = "src/kindpng_5575103.png" onClick = {updateCount}/>
      </div>

    </div>
  )
}

export default App