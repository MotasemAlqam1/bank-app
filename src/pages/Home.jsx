import Header from "../components/Header";
import Main from "../components/Main";
import Footer from "../components/Footer";

function Home({ accounts }) {
  return (
    <>
      <Header />
      <Main accounts={accounts} />
      <Footer />
    </>
  );
}

export default Home;