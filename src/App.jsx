import { Routes, Route } from "react-router-dom";

import { BankProvider } from "./context/BankContext";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AddAccount from "./pages/AddAccount";
import About from "./pages/About";

function App() {
  return (
    <BankProvider>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/add-account"
          element={<AddAccount />}
        />

        <Route path="/about" element={<About />} />

        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>

      <Footer />
    </BankProvider>
  );
}

export default App;