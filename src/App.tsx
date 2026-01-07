import { Button } from "@mui/material"
import DummyLocaleComponent from "./components/DummyLocaleComponent"
import { useCounterStore } from "./stores/useCounterStore"
import { useLocaleStore } from "./stores/useLocaleStore"


function App() {
  const { count, increment, decrement, reset } = useCounterStore()
  return (
    <>
      <h1>Count: {count}</h1>
      <button className="px-4 py-2 bg-blue-500 mr-2" onClick={increment}>INCREMENT</button>
      <button className="px-4 py-2 bg-blue-500 mr-2" onClick={decrement}>DECREMENT</button>
      <button className="px-4 py-2 bg-blue-500 mr-2" onClick={reset}>RESET</button>

      <DummyLocaleComponent/>
      
      <Button variant="contained">Contained</Button>

    
    </>
  )
}

export default App
