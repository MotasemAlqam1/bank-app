import Header from "../components/Header";
import Main from "../components/Main";
import Footer from "../components/Footer";
import AccountForm from "../components/AccountForm";

function Home({
  accounts,
  numberOfAccounts,
  addAccount,
  deleteAccount,
}) {
  return (
    <>
      <Header />

      <AccountForm addAccount={addAccount} />

      <Main
        accounts={accounts}
        numberOfAccounts={numberOfAccounts}
        deleteAccount={deleteAccount}
      />

      <Footer />
    </>
  );
}

export default Home;