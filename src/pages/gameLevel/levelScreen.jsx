import { useNavigate } from "react-router-dom";
import style from "../gameLevel/levelScreen.module.css";
import { useGameStore } from "../zustand/store";

function LevelScreen() {
  const navigate = useNavigate();
  const { unlocked } = useGameStore();
  const unlockedChapter = Number(unlocked ?? 1);

  return (
    <main className={style.selectScreen}>
      <div className={style.container}>
        <h1 className={style.title}>Chapter</h1>
        <p className={style.subtitle}>Pick a grid & start matching</p>

        <div className={style.levelGrid}>
          {unlockedChapter >= 1 && (
            <button
              type="button"
              className={style.levelCard}
              onClick={() => navigate("/game?level=easy&chapter=1")}
            >
              <div className={style.levelName}>RC</div>
              <div className={style.levelSize}>4×4</div>
              <div className={style.levelInfo}>한동대의 기본 RC부터!!</div>
            </button>
          )}

          {unlockedChapter >= 2 ? (
            <button
              type="button"
              className={style.levelCard}
              onClick={() => navigate("/game?level=medium&chapter=2")}
            >
              <div className={style.levelName}>department</div>
              <div className={style.levelSize}>4×6</div>
              <div className={style.levelInfo}>학부는 다 알아야겠죠..?</div>
            </button>
          ) : (
            <button
              type="button"
              className={style.levelCard}
              onClick={() => alert("RC를 클리어하세요")}
            >
              <div className={style.levelName}>department(locked)</div>
              <div className={style.levelSize}>4×6</div>
              <div className={style.levelInfo}>학부는 다 알아야겠죠..?</div>
            </button>
          )}

          {unlockedChapter >= 3 ? (
            <button
              type="button"
              className={style.levelCard}
              onClick={() => navigate("/game?level=hard&chapter=3")}
            >
              <div className={style.levelName}>club</div>
              <div className={style.levelSize}>4×9</div>
              <div className={style.levelInfo}>한동대의 다양한 동아리!!</div>
            </button>
          ) : (
            <button
              type="button"
              className={style.levelCard}
              onClick={() => alert("department를 클리어하세요")}
            >
              <div className={style.levelName}>club(locked)</div>
              <div className={style.levelSize}>4×9</div>
              <div className={style.levelInfo}>한동대의 다양한 동아리!!</div>
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

export default LevelScreen;