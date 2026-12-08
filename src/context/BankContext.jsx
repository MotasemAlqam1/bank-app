import {
  createContext,
  useState,
  useEffect,
} from "react";

import initState from "../data/initialState";

export const BankContext = createContext();

export function BankProvider({ children }) {
  const [state, setState] = useState(() => {
    const savedState = localStorage.getItem("bankState");

    return savedState
      ? JSON.parse(savedState)
      : initState;
  });

  useEffect(() => {
    localStorage.setItem(
      "bankState",
      JSON.stringify(state)
    );
  }, [state]);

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
    <BankContext.Provider
      value={{
        accounts: state.accounts,
        numberOfAccounts: state.numberOfAccounts,
        addAccount,
        deleteAccount,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}