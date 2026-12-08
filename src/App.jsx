import Home from "./pages/Home";
import { BankProvider } from "./context/BankContext";

function App() {
  return (
    <BankProvider>
      <Home />
    </BankProvider>
  );
}

export default App;