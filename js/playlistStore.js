import config from "./config.js";

// ===== 1. 테이블 이름 =====
// 테이블 이름을 저장하는 변수들
const PLAYLIST_TABLE = "playlist";
const SONG_TABLE = "playlist_songs"; 

// ===== 2. 접속 정보 =====
// 구조 분해 할당 -> config.@@@이런식으로 하면 불편하니까 작성함
const { SUPABASE_URL, SUPABASE_ANON_KEY } = config;
// 요청마다 보냄.json이라 알려주고 이게 정당한 요청인지 확인하는 그런 코드
const HEADERS = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
};

// ===== 3. 저장 함수 =====
// songs => [{}{}{}{}] 이런식으로 생겼다.
export async function savePlaylist(name, songs) {
    // 1. playlist 테이블에 1행 추가 → 새로 생긴 id 받기
    const res1 = await fetch(`${SUPABASE_URL}/rest/v1/${PLAYLIST_TABLE}`, {
        method: "POST",
        headers: { ...HEADERS, Prefer: "return=representation" },
        body: JSON.stringify({ name }),
    });
    if (!res1.ok) throw new Error(`플레이리스트 저장 실패 ${res1.status}: ${await res1.text()}`);
    const [playlist] = await res1.json();

    // 2. 곡들을 DB 컬럼 이름에 맞게 변환
    const rows = songs.map((s, i) => ({
        playlist_id: playlist.id,
        position: i,
        title: s.title,
        singer: s.singer,
        video_id: s.videoId,
        length: s.songLength,
    }));

    // 3. 곡 테이블에 여러 행을 한 번에 추가
    const res2 = await fetch(`${SUPABASE_URL}/rest/v1/${SONG_TABLE}`, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify(rows),
    });
    if (!res2.ok) throw new Error(`곡 저장 실패 ${res2.status}: ${await res2.text()}`);

    return playlist;
}