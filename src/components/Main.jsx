import AccountCard from "./AccountCard";

function Main({ accounts }) {
    return (
        <main>
            <h2>Bank Accounts</h2>

            <div className="accounts-container">
                {accounts.map((account) => (
                    <AccountCard
                        key={account.id}
                        account={account}
                    />
                ))}
            </div>
        </main>
    );
}

export default Main;