import { useState, useEffect } from "react";
import "./sean.css";
import { useNavigate } from "react-router-dom";

const SCRIPT = [
  { speaker: "solo", name: "캐릭터 A", text: "여기가 한동대학교인가" },
  { speaker: "right", name: "캐릭터 B", text: "안녕 너가 이번에 들어온 새내기니?" },
  {speaker: "left",name: "캐릭터 A",text: "안녕하게요 이번에 들어온 새내기에요"},
  { speaker: "right", name: "캐릭터 B", text: "반가워 나는 너의 새섬이야" },
  {speaker: "left",name: "캐릭터 A",text: "새섬이 뭐에요?"},
  { speaker: "right", name: "캐릭터 B", text: "새내기 섬김이라고 너에게 학교 생활을 아내해 줄 사람이야" },
  { speaker: "right", name: "캐릭터 B", text: "일단 rc부터 소개해줄게" },
];

export default function DialogueScene() {
  const [index, setIndex] = useState(0);
  const current = SCRIPT[index];
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter") {
        setIndex((prev) => (prev < SCRIPT.length - 1 ? prev + 1 : prev));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (index >= SCRIPT.length) {
      navigate("/level");
    }
  }, [index]);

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
            src="/charSolo.svg"
            alt="혼자 말하는 캐릭터"
            style={getCharStyle("solo")}
          />
        ) : (
          // 평소 대화할 때는 기존처럼 둘 다 표시
          <>
            <img src="/charA.svg" alt="캐릭터 A" style={getCharStyle("left")} />
            <img
              src="/charB.svg"
              alt="캐릭터 B"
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
