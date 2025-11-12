import { useNavigate } from "react-router-dom";
import style from "../gameLevel/levelScreen.module.css";

function LevelScreen() {
    let navigate = useNavigate();
    return (
        <main className={style.selectScreen}>
            <div className={style.container}>
                <h1 className={style.title}>SELECT LEVEL</h1>
                <p className={style.subtitle}>Pick a grid & start matching</p>
                <div className={style.levelGrid}>
                    <button
                        className={style.levelCard}
                        onClick={() => navigate("/game?level=easy")}>
                        <div className={style.levelName}>EASY</div>
                        <div className={style.levelSize}>4×4</div>
                        <div className={style.levelInfo}>Quick warm-up</div>
                    </button>
                    <button
                        className={style.levelCard}
                        onClick={() => navigate("/game?level=medium")}>
                        <div className={style.levelName}>MEDIUM</div>
                        <div className={style.levelSize}>4×6</div>
                        <div className={style.levelInfo}>Balanced challenge</div>
                    </button>
                    <button
                        className={style.levelCard}
                        onClick={() => navigate("/game?level=hard")}>
                        <div className={style.levelName}>HARD</div>
                        <div className={style.levelSize}>4×9</div>
                        <div className={style.levelInfo}>For speed demons</div>
                    </button>
                </div>
            </div>
        </main>
    );
}

export default LevelScreen;
