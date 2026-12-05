function AccountCard({ account }) {
    return (
        <div className="account-card">
            <h3>{account.customerName}</h3>

            <p>
                Account Number: {account.accountNumber}
            </p>

            <p>
                Account Type: {account.accountType}
            </p>
        </div>
    );
}

export default AccountCard;