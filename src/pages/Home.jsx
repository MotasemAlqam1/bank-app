import { useState, useEffect } from "react";

import Header from "../components/Header";
import Main from "../components/Main";
import Footer from "../components/Footer";

const initState = {
    accounts: [
        {
            id: 1,
            customerName: "Israa Othman",
            accountNumber: "123456",
            accountType: "Savings"
        },
        {
            id: 2,
            customerName: "Ahmad Zahran",
            accountNumber: "987654",
            accountType: "Student accounts"
        },
        {
            id: 3,
            customerName: "Omar Ali",
            accountNumber: "456789",
            accountType: "Current"
        },
        {
            id: 4,
            customerName: "Mohammad Ahmad",
            accountNumber: "654321",
            accountType: "Savings"
        }
    ],
    numberOfAccounts: 4
};

function Home() {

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

        const account = {
            id: crypto.randomUUID(),
            ...newAccount
        };

        setState((prevState) => ({
            ...prevState,
            accounts: [...prevState.accounts, account],
            numberOfAccounts: prevState.numberOfAccounts + 1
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
                numberOfAccounts: updatedAccounts.length
            };
        });
    }

    return (
        <>
            <Header />

            <Main
                accounts={state.accounts}
                numberOfAccounts={state.numberOfAccounts}
                onAddAccount={addAccount}
                onDeleteAccount={deleteAccount}
            />

            <Footer />
        </>
    );
}

export default Home;