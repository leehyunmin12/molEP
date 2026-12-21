// {}를 붙인 이유 : export default가 아니여서
import { savePlaylist } from "./playlistStore.js";

// ===== 1. 버튼 찾기 =====
// id를 가지고 찾는다. 버튼에 대한 정보를 저장
const saveBtn = document.getElementById("save-playlist");

// ===== 2. 클릭하면 실행 =====
// 버튼을 누를 때 마다 실행이 됨.
saveBtn.addEventListener("click", async () => {
    // 1. 저장할 곡 가져오기
    // 저장할 곡을 가져와요. []는 값이 없을때를 대비함.
    // PLAYLIST_FULL인 이유는 PLAYLIST는 shift로 줄어들기 때문임.
    const songs = JSON.parse(localStorage.getItem("PLAYLIST_FULL") || "[]");
    if (songs.length === 0) {
        alert("저장할 곡이 없어요.");
        return;
    }

    // 2. 이름 입력받기
    // 프롬프트로 무조건 플리이름을 작성하게 함.
    const name = prompt("플레이리스트 이름을 입력하세요", `${new Date().toLocaleDateString()} 플레이리스트`);
    // 취소 누르면 안됨
    if (name === null) return; // 취소 누름

    // 3. 저장 중 상태로 바꾸기
    saveBtn.disabled = true;
    saveBtn.textContent = "저장 중...";

    // 4. 저장 시도
    try {
        const playlist = await savePlaylist(name.trim() || "이름 없음", songs);
        saveBtn.textContent = `저장됨 ✓ #${String(playlist.id).padStart(4, "0")}`;
    } catch (e) {
        console.error(e);
        alert("저장에 실패했어요.");
        saveBtn.textContent = "플레이리스트 저장";
        saveBtn.disabled = false;
    }
});