import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WelcomeMessage from "./components/WelcomeMessage";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import ToggleText from "./components/Toggle";
import LiveInput from "./components/LiveInput";
import FruitList from "./components/FruitList";
import AddFruit from "./components/AddFruit";
import LoginForm from "./components/Login";

function App() {
  return (
    <div>
      <Header />
      <WelcomeMessage />

      <Greeting name="Sakina" />
      <Greeting name="Manha" />
      <Greeting name="Ayesha" />

      <Counter />
      <ToggleText />
      <LiveInput />
      <FruitList />
      <AddFruit />
      <LoginForm />

      <Footer />
    </div>
  );
}

export default App;
