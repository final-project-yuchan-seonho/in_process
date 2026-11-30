import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./nameScreen.module.css";
import { useGameStore } from "../zustand/store.jsx"

function NameScreen() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { dataName } = useGameStore();

  const handleStart = () => {
    if (name.trim().length < 1 || name.trim().length > 10){
      alert("Please enter between 1 and 10 characters."); /*이름 조건: 1글자 이상, 10글자 이하로 입력하라는 안내문구 띄워주기*/
      return;
    }
    dataName(name);
    if (name.trim().length < 3 || name.trim().length > 10){
      alert("닉네임은 3~10글자 사이를 사용해주세요!")
      return;
    }
    dataName(name.trim())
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
          required /*우선 입력을 꼭 하게 한다.*/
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
