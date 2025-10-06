import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header>
      <div>
        <h3>Kenz</h3>
        <h3>Frondend Developer</h3>

      </div>
      </header>
      <about>
        <p>My name is kenz.I like to play football and i am student at yenepoya deemed tobe university collage  </p>
      </about>
      <h3>project 1</h3>
      <p>a website for student to learn python language </p>
      <h3>project2</h3>
      <p>a website for student to learn java language</p>
      <footer>
        <h2>email: kenzcherak123@gmail.com
        </h2>
        <h2>phone no: 9999999999</h2>
      </footer>
    </>
    
  )
}

export default App
