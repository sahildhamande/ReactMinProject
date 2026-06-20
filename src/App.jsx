import { useState } from 'react'


function App() {
  const [color, setColor] = useState("Olive")

  return (
 
      <div className='W-full h-screen' 
      style={{backgroundColor:color}}
      >
       <div className='fixed flex flex-wrap justify-center  h-10 bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white p-2 rounded-3xl'>
          <button 
          onClick={()=>setColor("red")}
          className='outline-none px-4 py-1 rounded-full text-white'
           style={{backgroundColor:"red"}}
          >Red</button>

           <button 
           onClick={()=>setColor("Green")}
           className='outline-none px-4 py-1 rounded-full text-white'
           style={{backgroundColor:"Green"}}
          >Green</button>

            <button 
            onClick={()=>setColor("Blue")}
            className='outline-none px-4 py-1 rounded-full text-white'
           style={{backgroundColor:"Blue"}}
          >Blue</button>
        </div>
         </div> 
      </div>
      
    
  )
}

export default App
