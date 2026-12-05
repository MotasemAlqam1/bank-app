import { useState } from "react";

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
    ]
};

function Home() {

    const [state, setState] = useState(initState);

    console.log(state);

    return (
        <>
            <Header />
            <Main accounts={state.accounts} />
            <Footer />
        </>
    );
}

export default Home;