import AccountCard from "./AccountCard";
import AccountForm from "./AccountForm";

function Main({
    accounts,
    numberOfAccounts,
    onAddAccount,
    onDeleteAccount
}) {
    return (
        <main>

            <AccountForm onAddAccount={onAddAccount} />

            <h2>Bank Accounts</h2>

            <p className="accounts-count">
                Total Accounts: {numberOfAccounts}
            </p>

            <div className="accounts-container">

                {accounts.map((account) => (
                    <AccountCard
                        key={account.id}
                        account={account}
                        onDeleteAccount={onDeleteAccount}
                    />
                ))}

            </div>

            {accounts.length === 0 && (
                <p className="empty-message">
                    No bank accounts found.
                </p>
            )}

        </main>
    );
}

export default Main;