// Brian Ribeiro

import './App.css';
import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  var [multiplyer, setMultiplyer] = useState(1);

  const updateCount = () => setCount(count + multiplyer);

  const buyDoubleStuffed = () => {
    if (count >= 10) {
      setMultiplyer(multiplyer + 1); // If Instead setMultiplyer(multiplyer * 2) multiplyer increases exponentially.
      setCount(count - 10);
    }
  }

  const buyPartyPack = () => {
    if (count>= 100) {
      setMultiplyer(multiplyer + 5); // Same issue as above
      setCount(count - 100);
    }
  }

  const buyFullFeast = () => {
    if (count >= 1000) {
      setMultiplyer(multiplyer + 10); // Same issue as above
      setCount(count - 1000);
      }
  }


  return (
    <div className="App">
      <div className = "header">
        <h1>Samosa Selecter</h1>
        <h2> by Brian Ribeiro</h2>
        <h2>Count: {count}</h2>
        <img className = "samosa" src = "src/kindpng_5575103.png" onClick = {updateCount}/>
      </div>
      <div className = "container">
        <div className = 'upgrade'>
          <h3>Double Stuffed👯</h3>
          <p>2x per click</p>
          <button onClick = {buyDoubleStuffed}>10 samosas</button>
        </div>
        <div className = 'upgrade'>
          <h3>Party Pack 🎉</h3>
          <p>5x per click</p>
          <button onClick = {buyPartyPack}>100 samosas</button>
        </div>
        <div className = 'upgrade'>
          <h3>Full Feast 👩🏾‍🍳</h3>
          <p>10x per click</p>
          <button onClick = {buyFullFeast}>1000 samosas</button>
        </div>
      </div>
    </div>
  )
}

export default App