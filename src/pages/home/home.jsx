import { useEffect, useState } from "react"; // useEffect 추가
import style from "./home.module.css";
import { Link } from "react-router-dom";
import { getRankings } from "../../ranking/rankingStorage";
import sunnyBg from "../../bgphoto/hgu_sunny.jpg";
import cloudyBg from "../../bgphoto/hgu_cloudy.png";
import rainyBg from "../../bgphoto/hgu_rainny.png";
import snowyBg from "../../bgphoto/hgu_snowy.png";

// 현재 한국 시간 기준 날씨 코드 1개만 받아오도록 수정
const WEATHER_API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=36.0292&longitude=129.3648&current=weather_code&timezone=Asia%2FSeoul";

// WMO 날씨 코드 -> 4가지 상태 변환
function mapWeatherCode(code) {
  if (code === 0 || code === 1) return "sunny";
  if ([2, 3, 45, 48].includes(code)) return "cloudy";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snowy";
  if (
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(
      code,
    )
  ) {
    return "rainy";
  }
  return "sunny";
}

// 상태별 배경 이미지 매핑
const BG_MAP = {
  sunny: sunnyBg,
  cloudy: cloudyBg,
  rainy: rainyBg,
  snowy: snowyBg,
};

function Home() {
  const [activeLevel, setActiveLevel] = useState("easy");
  const [rankings] = useState(() => getRankings());
  const [weather, setWeather] = useState("sunny"); // 기본값은 맑은 날
  const [isLoading, setIsLoading] = useState(true); // 로딩 상태 추가

  // 마운트 시 날씨 API 호출
  useEffect(() => {
    fetch(WEATHER_API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("날씨 API 응답 오류");
        return res.json();
      })
      .then((data) => {
        const code = data?.current?.weather_code;
        if (typeof code === "number") {
          setWeather(mapWeatherCode(code));
        }
      })
      .catch((err) => {
        console.error("날씨 불러오기 실패:", err);
      })
      .finally(() => {
        setIsLoading(false); 
      });
  }, []);
  if (isLoading) {
    return (
      <div className={style.homeScreen}>
        <p style={{ fontSize: "1.2rem", letterSpacing: "0.1em" }}>
          캠퍼스 날씨를 불러오는 중...
        </p>
      </div>
    );
  }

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
    <div
      className={style.homeScreen}
      style={{
        backgroundImage: `url(${BG_MAP[weather]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className={style.homeContainer}>
        <div className={style.row}>
          <div className={style.left}>
            <h1 className={style.title}>한동대 마스터하기</h1>
            <p>카드 맞추기 게임으로 학교 정보를 익혀보세요!!</p>
            <p>학교에 대해서 얼마나 잘 알고 있는지 시험해보세요!!</p>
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
