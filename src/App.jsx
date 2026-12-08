import {useState} from "react";
import Home from "./pages/Home";
import initState from "./data/initialState";

function App() {

  const [state, setState] = useState(initState);

  return (
    <Home accounts={state.accounts} />
  )
}

export default App