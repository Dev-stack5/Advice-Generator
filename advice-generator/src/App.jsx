import { useEffect, useState } from "react";
import "./App.css";
import dividerDesktop from "./assets/pattern-divider-desktop.svg";
import dividerMobile from "./assets/pattern-divider-mobile.svg";
import dice from "./assets/icon-dice.svg";

function App() {
  const [advice, setAdvice] = useState({ id: "1", advice: "A nod is as good as a wink to a blind horse." });
  const getAdvice = async () => {
    try {
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json()
      setAdvice(data.slip)
      setisLoading(true)
    } catch {
      setAdvice("Take a breath and try again")
      
    } finally{
      setisLoading(false)
    }
  };
const [isLoading, setisLoading] = useState(false)


  return (
  <div className="container">
      <div className="advice-card">
        <h1>Advice # {advice.id}</h1>
        <p>“{advice.advice}”</p>

        <picture className="divider">
          <source media="(max-width: 480px)" srcSet={dividerMobile} />
          <img src={dividerDesktop} alt="" />
        </picture>

        <button
          className="dice-button"
          type="button"
          onClick={getAdvice}
          disabled={isLoading}
          aria-label="Generate a new piece of advice"
        >
          <img src={dice} alt="" />
        </button>
      </div>
    </div>
  );
}

export default App;
