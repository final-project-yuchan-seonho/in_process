import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useGameStore } from "../zustand/store.jsx";
import "./sean.css";
export default function DialogueScene() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const n = Number(searchParams.get("chapter") ?? 1);
  {
    /*||를 바꾸어 주엇음 이유는 */
  }
  const { name, unlocked } = useGameStore();
  const allSCRIPT = [
    {
      chapter: 0,
      speaker: "solo",
      name:`${name}`,
      text: "test",
    },
    {
      chapter: 1,
      speaker: "solo",
      name: `${name}`,
      text: "여기가 한동대학교인가",
    },
    {
      chapter: 1,
      speaker: "right",
      name: "카리나",
      text: "안녕 너가 이번에 들어온 새내기니?",
    },
    {
      chapter: 1,
      speaker: "left",
      name:`${name}`,
      text: "안녕하게요 이번에 들어온 새내기에요",
    },
    {
      chapter: 1,
      speaker: "right",
      name: "카리나",
      text: "반가워 나는 너의 새섬이야",
    },
    { chapter: 1, speaker: "left", name:`${name}`, text: "새섬이 뭐에요?" },
    {
      chapter: 1,
      speaker: "right",
      name: "카리나",
      text: "새내기 섬김이라고 너에게 학교 생활을 아내해 줄 사람이야",
    },
    {
      chapter: 1,
      speaker: "right",
      name: "카리나",
      text: "일단 rc부터 소개해줄게",
    },
    { chapter: 2, speaker: "카리나", name: "캐릭터 B", text: "어때?" },
    { chapter: 3, speaker: "카리나", name: "캐릭터 B", text: "test" },
  ];
  const SCRIPT = allSCRIPT.filter((line) => line.chapter === n);
  const current = SCRIPT[index];


  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== "Enter") return;
      else if (index < SCRIPT.length - 1) {
        setIndex(index + 1);
      } else {
        if (n === 0) {
          navigate("/");
        } else {
          navigate(`/level?chapter=${n}`);
        }
        // 마지막 대사에서 엔터 → 이동
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, navigate]);

  const getCharStyle = (position) => ({
    transition: "filter 0.3s ease, transform 0.3s ease",
    filter:
      current.speaker === position ? "none" : "saturate(30%) brightness(65%)",
    transform: current.speaker === position ? "scale(1.03)" : "scale(1)",
    transformOrigin: "bottom center",
  });

  return (
    <div className="scene-container">
      <div className="characters">
        {current.speaker === "solo" ? (
          // 혼자 말할 때는 이 이미지만 단독으로 표시
          <img
            src="/actors/man/차은우.png"
            alt={`name`}
            style={getCharStyle("solo")}
          />
        ) : (
          // 평소 대화할 때는 기존처럼 둘 다 표시
          <>
            <img
              src="/actors/man/차은우.png"
              alt={`name`}
              style={getCharStyle("left")}
            />
            <img
              src="/actors/women/카리나.png"
              alt="카리나"
              style={getCharStyle("right")}
            />
          </>
        )}
      </div>

      <div className="dialogue-box" data-speaker={current.speaker}>
        <div className="name">{current.name}</div>
        <p className="text">{current.text}</p>
        {index < SCRIPT.length - 1 && <span className="hint">Enter ▼</span>}
      </div>
    </div>
  );
}
