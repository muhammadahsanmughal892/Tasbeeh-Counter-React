
import './App.css'
import { useState} from 'react';

function App(){
  const[count , setCount] = useState(0)

  function increment(){
    setCount(count + 1);
  }
   function reset(){
    setCount(0);
  }
  function decrement(){
    setCount(count - 1);
  }
 
  return(
    
    <div className='counter'>
      <h1>Tasbeeh Counter</h1>

    <h1>{count}</h1>
    <button onClick={increment}>Plus</button>

    <button onClick={reset}>Reset</button>

    <button onClick={decrement}>Minus</button>
    
    </div>
  
  )
} 

export default App;