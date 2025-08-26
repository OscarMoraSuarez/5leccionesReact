import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './style.css'

function State() {
  const [count, setCount] = useState(0)

  const addOne=()=>{
   setCount(prevCount=>prevCount+1);
   setCount(prevCount=>prevCount+1);
  }
    
  

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div className="card">
        <button onClick={addOne}>
          count is {count}
        </button>
       
      </div>
      
    </>
  )
}

export default State
