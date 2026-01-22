import { useState } from "react";

function App() {

  let [count , setCount] = useState(0)


  const addValue = () =>{
    count += 1
    setCount(count)
    
    
  }

  const deleteValue = () =>{
    count -= 1
    setCount(count)
    
  }



  return (
    <>
      <h1>Hey,Shikhar</h1>
      <h3>counter value : {count}</h3>


      <button onClick={addValue}>Add Value</button>
      <br />
      <button onClick={deleteValue}>Decrease Value</button>
    </>
    
  )
}

export default App
