import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import TaskDropdown from './TaskDropdown.jsx'
import TaskSubsection from './TaskSubSection.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>


    
      

      <div className = 'container'>


      <TaskDropdown> </TaskDropdown>

      <TaskSubsection></TaskSubsection>
    
      
      


             
              
      </div>

      
     

    </div>
  )
}

export default App
