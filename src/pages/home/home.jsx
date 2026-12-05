import { useState } from "react";
import style from "./home.module.css";
import { Link } from "react-router-dom";
import { getRankings } from "../../ranking/rankingStorage";

const ST_KEY = "game_rankings";

function Home() {
  const [activeLevel, setActiveLevel] = useState("easy");
  const [rankings] = useState(() => getRankings());

  const filtered = rankings
    .filter((item) => item.level === activeLevel)
    .sort((a, b) => {
      const toSeconds = (t) => {
        if (!t) return Infinity;
        const [m, s] = t.split(":").map(Number);
        return m * 60 + s;
      };
      return toSeconds(a.time) - toSeconds(b.time);
    })
    .slice(0, 10);

  return (
    <div className={style.homeScreen}>
      <div className={style.homeContainer}>
        <div className={style.row}>
          <div className={style.left}>
            <h1 className={style.title}>MATCH THE PICTURES</h1>
            <p>REMEMBER THE PICTURES AND MATCH THE PAIRS.</p>
            <p>DO IT AS FAST AS YOU CAN.</p>
            <p>BREAK YOUR RECORD FAST.</p>
            <Link to="/name" className={style.playBtn}>
              PLAY
            </Link>
          </div>
          <div className={style.panel}>
            <div className={style.tabs}>
              <button
                className={activeLevel === "easy" ? style.active : ""}
                onClick={() => setActiveLevel("easy")}
              >
                EASY
              </button>
              <button
                className={activeLevel === "medium" ? style.active : ""}
                onClick={() => setActiveLevel("medium")}
              >
                MEDIUM
              </button>
              <button
                className={activeLevel === "hard" ? style.active : ""}
                onClick={() => setActiveLevel("hard")}
              >
                HARD
              </button>
            </div>
            <div className={style.table}>
              <div className={style.head}>
                <span>##</span>
                <span>Name</span>
                <span>Score</span>
                <span>Time</span>
              </div>
              {filtered.map((item, index) => (
                <div className={style.rowItem} key={item.id}>
                  <span>{index + 1}</span>
                  <span>{item.name}</span>
                  <span>{item.score}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
