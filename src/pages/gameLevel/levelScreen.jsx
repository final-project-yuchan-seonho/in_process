import { useNavigate , useSearchParams} from "react-router-dom";
import style from "../gameLevel/levelScreen.module.css";

function LevelScreen() {
    let navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const n = searchParams.get("chapter") ?? 1;{/*??과 ||의 차이는*/}
    return (
        <main className={style.selectScreen}>
            <div className={style.container}>
                <h1 className={style.title}>SELECT LEVEL</h1>
                <p className={style.subtitle}>Pick a grid & start matching</p>
                <div className={style.levelGrid}>
                    {Number(n) >= 1 && (<button
                        className={style.levelCard}
                        onClick={() =>navigate(`/game?level=easy&chapter=${n}`)}>
                        <div className={style.levelName}>EASY</div>
                        <div className={style.levelSize}>4×4</div>
                        <div className={style.levelInfo}>Quick warm-up</div>
                    </button>)}

                    {Number(n) >= 2 ? (<button
                        className={style.levelCard}
                        onClick={() => navigate(`/game?level=medium&chapter=${n}`)}>
                        <div className={style.levelName}>MEDIUM</div>
                        <div className={style.levelSize}>4×6</div>
                        <div className={style.levelInfo}>Balanced challenge</div>
                    </button>):
                    (<button
                        className={style.levelCard}
                        onClick={()=>alert("쉬움을 클리어해세요")}>
                        <div className={style.levelName}>MEDIUM(lacked)</div>
                        <div className={style.levelSize}>4×6</div>
                        <div className={style.levelInfo}>Balanced challenge</div>
                    </button>)
                    }
                    {Number(n) >= 3 ? (<button
                        className={style.levelCard}
                        onClick={() => navigate(`/game?level=hard&chapter=${n}`)}>
                        <div className={style.levelName}>HARD</div>
                        <div className={style.levelSize}>4×9</div>
                        <div className={style.levelInfo}>For speed demons</div>
                    </button>):
                    (<button
                        className={style.levelCard}
                        onClick={()=>alert("보통을 클리어해세요")}>
                        <div className={style.levelName}>HARD(lacked)</div>
                        <div className={style.levelSize}>4×9</div>
                        <div className={style.levelInfo}>For speed demons</div>
                    </button>)}
                </div>
            </div>
        </main>
    );
}

export default LevelScreen;
