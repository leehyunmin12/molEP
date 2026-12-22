// ===== 1. 저장 키 ====
// localstorage에 저장할 이름, 많이 사용해서 변수에 넣음.
const KEY = "STUDY_TODAY";

// ===== 2. 오늘 날짜 만들기 (한국 시간 기준) =====
// 오늘 날짜를 문자열화
function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`; // 예: "2026-12-22"
}

// ===== 3. 빈 기록 만들기 =====
// 초기화 느낌, 기본 틀
function emptyRecord() {
    return {
        date: todayKey(),
        studySec: 0,     // 공부 시간(초)
        restSec: 0,      // 쉬는 시간(초)
        sessions: 0,     // 50분 완료 횟수
        startedAt: null, // 오늘 처음 시작한 시각
        endedAt: null,   // 마지막으로 끝낸 시각
    };
}

// ===== 4. 읽기 / 저장 =====
// 오늘의 기록을 읽기
export function getToday() {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    // 기록이 없거나 날짜가 오늘이 아니면 새로 시작
    if (!saved || saved.date !== todayKey()) {
        return emptyRecord();
    }
    return saved;
}

function save(record) {
    localStorage.setItem(KEY, JSON.stringify(record));
}

// ===== 5. 기록 함수들 =====
// 1초마다 부르는 함수
export function addStudySecond() {
    const record = getToday();
    if (record.startedAt === null) {
        record.startedAt = Date.now(); // 오늘 처음 공부를 시작한 순간
    }
    record.studySec++;
    save(record);
}

export function addRestSecond() {
    const record = getToday();
    record.restSec++;
    save(record);
}

export function addSession() {
    const record = getToday();
    record.sessions++;
    save(record);
}

export function endToday() {
    const record = getToday();
    record.endedAt = Date.now();
    save(record);
}

// ===== 6. 화면 표시용 변환 =====
// 5400 → "1시간 30분", 300 → "5분", 45 → "45초"
export function formatDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    if (h > 0) return `${h}시간 ${m}분`;
    if (m > 0) return `${m}분`;
    return `${sec}초`;
}