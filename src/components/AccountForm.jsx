import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BankContext } from "../context/BankContext";

function AccountForm() {
  const { addAccount } = useContext(BankContext);
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("Savings");

  function handleSubmit(event) {
    event.preventDefault();

    const newAccount = {
      id: crypto.randomUUID(),
      customerName,
      accountNumber,
      accountType,
    };

    addAccount(newAccount);

    setCustomerName("");
    setAccountNumber("");
    setAccountType("Savings");

    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Account</h2>

      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Account Number"
        value={accountNumber}
        onChange={(e) => setAccountNumber(e.target.value)}
        required
      />

      <select
        value={accountType}
        onChange={(e) => setAccountType(e.target.value)}
      >
        <option value="Savings">Savings</option>
        <option value="Current">Current</option>
        <option value="Student accounts">
          Student accounts
        </option>
      </select>

      <button type="submit">Add Account</button>
    </form>
  );
}

export default AccountForm;