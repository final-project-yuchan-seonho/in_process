// src/utils/rankingStorage.js
const ST_KEY = "game_rankings";

// 랭킹 불러오기 (Home에서 사용)
export function getRankings() {
  try {
    const saved = localStorage.getItem(ST_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("랭킹 불러오기 실패:", error);
    return [];
  }
}

// 랭킹 저장하기 (게임 페이지에서 사용)
export function saveRanking({ name, score, time, level }) {
  const prev = getRankings();
  const newRecord = {
    id: Date.now(),
    name,
    score,
    time,
    level: String(level).toLowerCase(), // "EASY"로 들어와도 "easy"로 통일
  };

  localStorage.setItem(ST_KEY, JSON.stringify([...prev, newRecord]));
}