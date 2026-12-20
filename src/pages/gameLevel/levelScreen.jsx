import { useNavigate, useSearchParams } from "react-router-dom";
import style from "../gameLevel/levelScreen.module.css";
import { useState } from "react";
import { useGameStore } from "../zustand/store";

function LevelScreen() {
    let navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const n = searchParams.get("chapter") ?? 1;

    return (
        <main className={style.selectScreen}>
            <div className={style.container}>
                <h1 className={style.title}>Chapter</h1>
                <p className={style.subtitle}>Pick a grid & start matching</p>
                <div className={style.levelGrid}>
                    {Number(n) >= 1 && (<button
                        className={style.levelCard}
                        onClick={() =>navigate(`/game?level=easy&chapter=${n}`)}>
                        <div className={style.levelName}>RC</div>
                        <div className={style.levelSize}>4×4</div>
                        <div className={style.levelInfo}>한동대의 기본 RC부터!!</div>
                    </button>)}

                    {Number(n) >= 2 ? (<button
                        className={style.levelCard}
                        onClick={() => navigate(`/game?level=medium&chapter=${n}`)}>
                        <div className={style.levelName}>department(lacked)</div>
                        <div className={style.levelSize}>4×6</div>
                        <div className={style.levelInfo}>학부는 다 알아야겠죠..?</div>
                    </button>):
                    (<button
                        className={style.levelCard}
                        onClick={()=>alert("RC을 클리어해세요")}>
                        <div className={style.levelName}>department(lacked)</div>
                        <div className={style.levelSize}>4×6</div>
                        <div className={style.levelInfo}>학부는 다 알아야겠죠..?</div>
                    </button>)
                    }
                    {Number(n) >= 3 ? (<button
                        className={style.levelCard}
                        onClick={() => navigate(`/game?level=hard&chapter=${n}`)}>
                        <div className={style.levelName}>club(lacked)</div>
                        <div className={style.levelSize}>4×9</div>
                        <div className={style.levelInfo}>한동대의 다양한 동아리!!</div>
                    </button>):
                    (<button
                        className={style.levelCard}
                        onClick={()=>alert("department을 클리어해세요")}>
                        <div className={style.levelName}>club(lacked)</div>
                        <div className={style.levelSize}>4×9</div>
                        <div className={style.levelInfo}>한동대의 다양한 동아리!!</div>
                    </button>)}
                </div>
            </div>
        </main>
    );
}

export default LevelScreen;
