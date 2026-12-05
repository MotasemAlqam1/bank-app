import { useState } from "react";

function AccountForm({ onAddAccount }) {

    const [customerName, setCustomerName] = useState("");
    const [accountNumber, setAccountNumber] = useState("");
    const [accountType, setAccountType] = useState("Savings");

    function handleSubmit(event) {

        event.preventDefault();

        const newAccount = {
            customerName,
            accountNumber,
            accountType
        };

        onAddAccount(newAccount);

        setCustomerName("");
        setAccountNumber("");
        setAccountType("Savings");
    }

    return (
        <form className="account-form" onSubmit={handleSubmit}>

            <h2>Add New Account</h2>

            <label>Customer Name</label>

            <input
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Enter customer name"
                required
            />

            <label>Account Number</label>

            <input
                type="text"
                value={accountNumber}
                onChange={(event) => setAccountNumber(event.target.value)}
                placeholder="Enter account number"
                required
            />

            <label>Account Type</label>

            <select
                value={accountType}
                onChange={(event) => setAccountType(event.target.value)}
            >
                <option value="Savings">Savings</option>
                <option value="Student accounts">Student accounts</option>
                <option value="Current">Current</option>
            </select>

            <button type="submit">
                Add Account
            </button>

        </form>
    );
}

export default AccountForm;