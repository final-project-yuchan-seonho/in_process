import { Link, useNavigate, useSearchParams } from "react-router-dom";
import style from "./gameBoard.module.css";
import { Data } from "../../data/data.jsx";
import { useEffect, useState } from "react";
import { ShowTutorial } from "../../driver/driver.jsx";
import { useGameStore } from "../zustand/store.jsx";
import { saveRanking } from "../../ranking/rankingStorage";
import cardBackImg from "../../bgphoto/back.png";

function Gameboard() {
  /* ---------------------------------------------------
       USESTATE SYSTEM
    --------------------------------------------------- */
  const [cards, setCards] = useState([]);
  const [selectedOne, setSelectedOne] = useState(null);
  const [selectedTwo, setSelectedTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [running, setRunning] = useState(true);
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [win, setWin] = useState(false);

  const { name, unlocked,unlock } = useGameStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const level = searchParams.get("level");

  const [n] = useState(unlocked);
  const [infoCard, setInfoCard] = useState(null); /*카드 정보*/
  const [preview, setPreview] = useState(false);//처음 시작할때 전체 카드 위치 확인용

  /* ---------------------------------------------------
       NAME
    --------------------------------------------------- */
  useEffect(() => {
    if (!name || name.trim() === "") navigate("/");
  }, [name, navigate]);

  /* ---------------------------------------------------
       DRİVER JS
    --------------------------------------------------- */
  useEffect(() => {
    ShowTutorial(style);
  }, [cards]);

  /* ---------------------------------------------------
       CARD SYSTEM
    --------------------------------------------------- */
  const prepareCards = () => {
    const count = level === "easy" ? 8 : level === "medium" ? 12 : 18;
    const selected_date = Data.filter((d) => d.id === n);
    {
      /*스토리에 맞는 데이터만 추출*/
    }
    const shuffled = [...selected_date].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);
    const doubled = [...selected, ...selected].sort(() => Math.random() - 0.5);

    setCards(
      doubled.map((card) => ({
        ...card,
        id: Math.random(),
        matched: false,
        isTrap: false,
        revealed: false,
      })),
    );
    setScore(0);
    setTimeout(() => resetSelection(), 500);

    setTimeout(() => setPreview(true), 300);    // 0.3초 뒤 앞면으로 뒤집기
    setTimeout(() => setPreview(false), 1800); // 1초 뒤 다시 덮기

  };
  
  

  useEffect(() => prepareCards(), [level]);

  const resetSelection = () => {
    setSelectedOne(null);
    setSelectedTwo(null);
    setDisabled(false);
    
  };

  /* ---------------------------------------------------
       GAME SYSTEM
    --------------------------------------------------- */
  useEffect(() => {
    if (selectedOne && selectedTwo) {
      setDisabled(true);
      if (selectedOne.name === selectedTwo.name) {
        setScore((prev) => prev + 100);
        // 0.8초간 맞춘 그림을 보여준 뒤 빈칸(matched: true)으로 숨김
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.name === selectedOne.name
                ? { ...card, matched: true }
                : card,
            ),
          );
          resetSelection();
        }, 800);
      } else {
        setTimeout(() => {
          setScore((prev) => prev - 10);
          resetSelection();
        }, 800);
      }
    }
  }, [selectedOne, selectedTwo]);

  const handleClick = (card) => {
    if (preview || disabled || card.matched || card.revealed || card === selectedOne)
      return;

    if (card.isTrap) {
      setDisabled(true);
      setCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, revealed: true } : c)),
      );
      setScore((prev) => prev - 10);

      setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === card.id
              ? { ...c, isTrap: false, matched: true, revealed: false }
              : c,
          ),
        );
        setDisabled(false);
      }, 700);
      return;
    }
    setInfoCard(card); /*카드 정보를 띄우기*/
    selectedOne ? setSelectedTwo(card) : setSelectedOne(card);
  };

  /* ---------------------------------------------------
       TIMER & TRAP SYSTEM
    --------------------------------------------------- */
  useEffect(() => {
    if (unlocked >= 4){ 
      navigate("/sean", { replace: true });
    }
  }, []);

  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => setTime((prev) => prev + 1), 1000);
    return () => clearInterval(tick);
  }, [running]);

  useEffect(() => {
    if (running && time > 0 && time % 20 === 0) {
      setCards((prev) => {
        const empty = prev
          .map((card, idx) => (card.matched ? idx : -1))
          .filter((idx) => idx !== -1);

        if (empty.length === 0) return prev;

        const randomIdx = empty[Math.floor(Math.random() * empty.length)];
        const nextCards = [...prev];
        nextCards[randomIdx] = {
          id: Math.random(),
          name: "trap",
          path: "/actors/trap.png",
          isTrap: true,
          matched: false,
          revealed: false,
        };
        return nextCards;
      });
    }
  }, [time, running]);

  const formatTime = () => {
    const m = Math.floor(time / 60);
    const s = time % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  /* ---------------------------------------------------
       RESTART
    --------------------------------------------------- */
  const handleRestart = () => {
    setWin(false);
    setTime(0);
    setScore(0);
    setRunning(false);
    setTimeout(() => setRunning(true), 200);
    prepareCards();
  };

  /* ---------------------------------------------------
       WİN AND APİ
    --------------------------------------------------- */

  useEffect(() => {
    const hasUnmatchedNormal = cards.some(
      (card) => !card.isTrap && !card.matched,
    );

    if (!win && cards.length > 0 && !hasUnmatchedNormal) {
      setRunning(false);
      setWin(true);
      unlock(n + 1);

      saveRanking({
        name,
        score,
        time: formatTime(),
        level,
      });
    }
  }, [cards, win]);

  return (
    <main className={style.boardWrapper}>
      <div className={style.topbar}>
        <button className={style.btn} onClick={handleRestart}>
          RESTART
        </button>
        <div className={style.centerInfo}>
          <span>{name}</span>
          <span className={style.score}>SCORE: {score}</span>
          <span className={style.time}>TIME: {formatTime()}</span>
        </div>
        <Link to="/" className={style.btn}>
          HOME
        </Link>
      </div>

      <div className={`${style.boardGrid} ${style[level]}`}>
        {cards.map((card) => (
          <div
            key={card.id}
            className={`${style.card} ${card === selectedOne || card === selectedTwo || card.matched || card.revealed || preview ? style.flipped : ""} ${card.matched ? style.hidden : ""}`}
            onClick={() => handleClick(card)}
          >
            <div className={style.cardInner}>
              <img
                className={style.cardFront}
                src={card.path}
                alt={card.name}
              />
              <img className={style.cardBack} src={cardBackImg} alt="" />
            </div>
          </div>
        ))}
      </div>
      {infoCard && !win && (
        <div className={style.infoPanel}>
          <img
            src={infoCard.path}
            alt={infoCard.name}
            className={style.infoImg}
          />
          <div className={style.infoText}>
            <h3>{infoCard.name}</h3>
            {infoCard.description && <p>{infoCard.description}</p>}
          </div>
          <button className={style.btn} onClick={() => setInfoCard(null)}>
            닫기
          </button>
        </div>
      )}

      {win && (
        <div className={style.winOverlay}>
          <div className={style.winCard}>
            <h1 className={style.winTitle}>CONGRATULATIONS!</h1>
            <p className={style.winName}>{name}</p>
            <div className={style.winStats}>
              <span>
                Score: <b>{score}</b>
              </span>
              <span>
                Time: <b>{formatTime()}</b>
              </span>
            </div>
            <div className={style.winActions}>
              <Link to="/sean">NEXT STORY</Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
export default Gameboard;
