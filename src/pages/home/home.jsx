import { useEffect, useState } from "react";
import style from "./home.module.css";
import { Link } from "react-router-dom";
import axios from "axios";
function Home() {

    const [list, setList] = useState([]);
    const [activeLevel, setActiveLevel] = useState("easy");
    useEffect(() => {
        axios.get(import.meta.env.VITE_MEMORY_API_URL)/*axios사용함 get을로 읽어옴*/ 
            .then(({ data }) => setList(Array.isArray(data) ? data : []))/*읽기에 성공하면 data가 어레이이면 어레이로 반환 차입이 어레이가 아니면 빈 리스트로 반한 */
            .catch(() => setList([]));/*읽기에 실패라면 빈 리스트 반환*/
    }, []);

    const filtered = list
        .filter(item => item.level === activeLevel)
        .sort((a, b) => {
            const toSeconds = (t) => {
                const [m, s] = t.split(":").map(Number);
                return m * 60 + s;
            };
            return toSeconds(a.time) - toSeconds(b.time);
        });
        
    return (
        <div className={style.homeScreen}>
            <div className={style.homeContainer}>
                <div className={style.row}>
                    <div className={style.left}>
                        <h1 className={style.title}>MATCH THE PICTURES</h1>
                        <p>REMEMBER THE PICTURES AND MATCH THE PAIRS.</p>
                        <p>DO IT AS FAST AS YOU CAN.</p>
                        <p>BREAK YOUR RECORD FAST.</p>
                        <Link to="/name" className={style.playBtn}>PLAY</Link>
                    </div>
                    <div className={style.panel}>
                        <div className={style.tabs}>
                            <button className={activeLevel === "easy" ? style.active : ""} onClick={() => setActiveLevel("easy")}>EASY</button>
                            <button className={activeLevel === "medium" ? style.active : ""} onClick={() => setActiveLevel("medium")}>MEDIUM</button>
                            <button className={activeLevel === "hard" ? style.active : ""} onClick={() => setActiveLevel("hard")}>HARD</button>
                        </div>
                        <div className={style.table}>{/*여기에 api를 통해 넣어야함*/}
                            <div className={style.head}>
                                <span>#</span><span>Name</span><span>Score</span><span>Time</span>
                            </div>
                            {filtered.map((e, i) => (
                                <div className={style.rowItem} key={e.id}>
                                    <span>{i + 1}</span>
                                    <span>{e.name}</span>
                                    <span>{e.score}</span>
                                    <span>{e.time}</span>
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
