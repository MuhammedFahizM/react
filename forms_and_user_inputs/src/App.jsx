import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Controlled_Forms from './components/Controlled_Forms'
import Form_Validation from './components/Form_Validation'
import Styled_Forms from './components/Styled_Forms'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Controlled_Forms/> */}
      {/* <Form_Validation/> */}
      <Styled_Forms/>
    </>
  )
}

export default App
