// 필요한 함수 2개만 가져옴.
import { getToday, endToday } from "./studyToday.js";

// ===== 1. 버튼 찾기 =====
const endBtn = document.getElementById("end-button");

// ===== 2. 클릭하면 실행 =====
// 클릭하면 실행함.
endBtn.addEventListener("click", () => {
    // 1. 공부 기록이 있는지 확인
    const record = getToday();
    if (record.studySec === 0) {
        alert("아직 오늘 공부 기록이 없어요. 타이머를 먼저 시작해 주세요.");
        return;
    }

    // 2. 정말 끝낼지 확인
    // 한번더 확인함
    if (!confirm("오늘 공부를 끝낼까요?")) return;

    // 3. 종료 시각 저장
    endToday();

    // 4. 결과 페이지로 이동
    location.href = "result.html";
});