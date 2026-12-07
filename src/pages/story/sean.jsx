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
    {/*엔딩*/},
    { chapter: 0, speaker: "left", name:`${name}`, text: "이렇게 많은 동아리가 있다니!!" },

    { chapter: 0, speaker: "right", name: "카리나", text: "어떤 동아리가 가장 마음에 들어?" },

    { chapter: 0, speaker: "left", name:`${name}`, text: "다 너무 매력적이라 못 고르겠어요" },
    { chapter: 0, speaker: "right", name: "카리나", text: "그래 아직 새내기인데 마음껏 고민하고 하고 싶은게 생기면 그때 결정해!!" },

    { chapter: 0, speaker: "left", name:`${name}`, text: "네!!" },
    { chapter: 0, speaker: "left", name:`${name}`, text: "오늘 정말 감사합니다.덕분에 몰랐던 내용들을 알 수 있었어요" },
    { chapter: 0, speaker: "right", name: "카리나", text: "그래 그럼 앞으로 즐거운 한동 생활을 기도할게!!" },
  
    {chapter:0 ,speaker: "solo",name: `${name}`,text: "THE END",},


    {/*챕터1*/},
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
      text: "안녕 네가 이번에 들어온 새내기니?",
    },
    {
      chapter: 1,
      speaker: "left",
      name:`${name}`,
      text: `안녕하세요 이번에 들어온 새내기${name}에요`,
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
      text: "새내기 섬김이라고 너에게 학교 생활을 안내해 줄 사람이야",
    },
    {
      chapter: 1,
      speaker: "right",
      name: "카리나",
      text: "일단 rc와 기숙사에 대해 알려줄게",
    },

    {/*챕터 2*/},

    { chapter: 2, speaker: "right", name: "카리나", text: "어때" },
    { chapter: 2, speaker: "right", name: "카리나", text: "이제 rc와 기숙사에 대해 조금은 알겠지?" },

    { chapter: 2, speaker: "left", name:`${name}`, text: "네!!" },

    { chapter: 2, speaker: "right", name: "카리나", text: "자 그러면 이제 우리 학교의 학부에 대해 알려줄게" },
    
    {/*챕터 3*/},
    { chapter: 3, speaker: "left", name:`${name}`, text: "우와 한동대학교에 이렇게 다양한 학과를 고를 수 있다니!!" },
    { chapter: 3, speaker: "right", name: "카리나", text: "어때 방금 본 학과 중에 관심있는 학과있어?" },

    { chapter: 3, speaker: "left", name:`${name}`, text: "저는 Ai컴퓨터전자공학부요" },
    { chapter: 3, speaker: "left", name:`${name}`, text: "요즘같은 Ai시대에 AI에 대한 공부는 필수죠" },
    { chapter: 3, speaker: "right", name: "카리나", text: "그래 그럼 이제 마지막으로 동아리에 대해 알아볼까?" },
    { chapter: 3, speaker: "left", name:`${name}`, text: "네!!" },

    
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
