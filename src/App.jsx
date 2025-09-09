import { useState } from 'react'
import './App.css'
import { Converter } from './Converter'
import { FloatingBits } from './FloatingBits'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Converter/>
      <FloatingBits/>
    </>
  )
}

export default App
