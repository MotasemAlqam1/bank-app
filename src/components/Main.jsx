import AccountCard from "./AccountCard";

function Main({ accounts, numberOfAccounts, deleteAccount }) {
  return (
    <main>
      <h2>Bank Accounts</h2>

      <h3>Total Accounts: {numberOfAccounts}</h3>

      <div className="accounts-container">
        {accounts.length === 0 ? (
          <p>No accounts found</p>
        ) : (
          accounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              deleteAccount={deleteAccount}
            />
          ))
        )}
      </div>
    </main>
  );
}

export default Main;