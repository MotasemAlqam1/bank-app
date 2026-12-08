import { useState } from "react";
import Home from "./pages/Home";
import initState from "./data/initialState";

function App() {
  const [state, setState] = useState(initState);

  function addAccount(newAccount) {
    setState((prevState) => ({
      ...prevState,
      accounts: [...prevState.accounts, newAccount],
      numberOfAccounts: prevState.numberOfAccounts + 1,
    }));
  }

  function deleteAccount(id) {
  setState((prevState) => {
    const updatedAccounts = prevState.accounts.filter(
      (account) => account.id !== id
    );

    return {
      ...prevState,
      accounts: updatedAccounts,
      numberOfAccounts: updatedAccounts.length,
    };
  });
}

  return (
    <Home
      accounts={state.accounts}
      numberOfAccounts={state.numberOfAccounts}
      addAccount={addAccount}
      deleteAccount={deleteAccount}
    />
  );
}

export default App;