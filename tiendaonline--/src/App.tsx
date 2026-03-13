import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header className="bg-gray-800 text-white text-center p-4">
        <h1 className="text-red-400 text-3xl font-bold p-5"> Desarrollo de Software </h1>
      </header>

      <body>
        <div className="App">
          <div>
            <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" 
              onClick={() => setCount((count) => count + 1)}>
              count is {count}
            </button>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptates, mollitia ipsa? Optio corporis ut consequatur perferendis eos hic reiciendis, magni, commodi placeat ullam harum perspiciatis nobis, et accusantium corrupti porro.
            </p>
          </div>
          <p>
            Derechos Reservados
          </p>
        </div>
      </body>

      <footer className="bg-gray-800 text-white text-center p-4">
        &copy; Todos los derechos reservados.
      </footer>
    </>
  )
}

export default App