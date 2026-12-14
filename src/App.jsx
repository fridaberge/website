import { useEffect, useState } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Crochet from "./components/HobbyPages/Crochet";

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    function handleHashChange() {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const isCrochetPage =
    hash === "#/crochet" || hash === "#/crochet/";

  return (
    <div className="container">
      <Header />

      {isCrochetPage ? (
        <main className="main">
          <Crochet />
        </main>
      ) : (
        <Main />
      )}
    </div>
  );
}