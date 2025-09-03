import { BrowserRouter, HashRouter } from "react-router";
import AppRoute from "./components/AppRoute";
import Navigation from "./layouts/Navigation";
import "./index.css";
import Header from "./layouts/Header";
import Main from "./layouts/Main";
import Footer from "./layouts/Footer";

const App = () => {
  return (
    <HashRouter>
      <Header />
      <Main />
      <Footer />
    </HashRouter>
  );
};

export default App;
