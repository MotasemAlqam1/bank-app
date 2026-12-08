import { useContext } from "react";
import { BankContext } from "../context/BankContext";

function AccountCard({ account }) {
  const { deleteAccount } = useContext(BankContext);

  return (
    <div className="account-card">
      <h3>{account.customerName}</h3>

      <p>Account Number: {account.accountNumber}</p>

      <p>Account Type: {account.accountType}</p>

      <button
        className="delete-btn"
        onClick={() => deleteAccount(account.id)}
      >
        Delete Account
      </button>
    </div>
  );
}

export default AccountCard;