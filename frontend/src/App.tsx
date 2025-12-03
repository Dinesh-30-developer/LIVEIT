import { useState } from 'react'
import liveitLogo from './assets/liveit.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://your-liveit-website.com" target="_blank">
          <img src={liveitLogo} className="logo" alt="LiveIt logo" />
        </a>
      </div>
      <h1>LiveIt App</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Welcome to the LiveIt experience!
      </p>
    </>
  )
}

export default App
