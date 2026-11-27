import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./nameScreen.module.css";
import { useGameStore } from "../zustand/store.jsx"

function NameScreen() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { dataName } = useGameStore();

  const handleStart = () => {
    if (name.trim().length < 3 || name.trim().length > 10){
      alert("pless put your name at 3 to 10 letters")
      return;
    }
    dataName(name)
    navigate("/level");
  };

  return (
    <main className={style.wrapper}>
      <div className={style.box}>
        <h1 className={style.title}>ENTER YOUR NAME</h1>
        <input
          type="text"
          placeholder="Your name"
          className={style.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className={style.button} onClick={handleStart}>
          CONTINUE
        </button>
      </div>
    </main>
  );
}

export default NameScreen;
