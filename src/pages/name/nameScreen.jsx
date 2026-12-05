import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./nameScreen.module.css";
import { useGameStore } from "../zustand/store.jsx"

function NameScreen() {
  const [name, setName] = useState("");
  const [error, setError] = useState(""); // 에러 문구 상태 (""이면 정상)
  const navigate = useNavigate();
  const { dataName } = useGameStore();

  const handleStart = () => {
    const trimmed = name.trim();

    if(trimmed.length < 1){
      setError("한 글자 이상 입력해주세요");
      return;
    }
    if(trimmed.length >10){
      setError("10글자 이하로 입력해주세요");
      return;
    }
    setError("");
    dataName(trimmed);
    navigate("/sean");  
  };
  const handleChange = (e) => {
    setName(e.target.value);
    if (error) setError(""); // 다시 입력하기 시작하면 빨간 테두리·안내 문구 즉시 해제
  };

  return (
    <main className={style.wrapper}>
      <div className={style.box}>
        <h1 className={style.title}>ENTER YOUR NAME</h1>
        <input
          type="text"
          placeholder="Your name"
          className={error ? style.inputError : style.input}
          value={name}
          onChange={handleChange}
        />
        {error && <p className={style.errorMsg}>{error}</p>}
        <button className={style.button} onClick={handleStart}>
          CONTINUE
        </button>
      </div>
    </main>
  );
}

export default NameScreen;
