
import { useState, StrictMode } from 'react'





function App() {

  var [counter, setcounter] = useState(1)
  const [error, setError] = useState("");

  function addvalue() {

    if (counter < 20) {
      counter++
      setcounter(counter)
      console.log(counter)
      setError("");
    } else {
      console.log("Error")
      setError("❌ Counter cannot go above 20");
    }
  }

  function decvalue() {
    if (counter > 0) {
      counter--
      setcounter(counter)
      console.log(counter)
      setError("");
    } else {
      console.log("Error")
      setError("❌ Counter cannot go below 0");
    }
  }

  return (
    <>
      <center>
        <h1>Faiz Shaikh {counter}</h1>
        <button onClick={addvalue}>Add Value {counter} </button>
        <button onClick={decvalue}>Decrease Value {counter} </button>

        {error && <p style={{ color: "red" }}>{error}</p>}

      </center>
    </>
  )
}

export default App
