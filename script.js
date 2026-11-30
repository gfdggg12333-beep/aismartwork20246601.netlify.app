const audio = document.getElementById("bgm");
const audioToggle = document.getElementById("audioToggle");
const muteToggle = document.getElementById("muteToggle");

function updateAudioButton() {
  const playing = !audio.paused;
  audioToggle.innerHTML = playing ? "Ⅱ <span>PAUSE MUSIC</span>" : "♪ <span>PLAY MUSIC</span>";
  muteToggle.textContent = audio.muted ? "SOUND OFF" : "SOUND ON";
}

audioToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try { await audio.play(); } catch (error) {
      alert("배경음악 파일을 assets/bgm.mp3 위치에 넣어주세요.");
    }
  } else {
    audio.pause();
  }
  updateAudioButton();
});

muteToggle.addEventListener("click", () => {
  audio.muted = !audio.muted;
  updateAudioButton();
});

// 브라우저가 허용하는 경우에만 자동 재생됩니다.
// 소리 자동 재생이 차단되면 사용자가 PLAY MUSIC을 눌러 재생할 수 있습니다.
window.addEventListener("load", async () => {
  try { await audio.play(); } catch (error) { /* 사용자 재생 대기 */ }
  updateAudioButton();
});

document.querySelectorAll("[data-placeholder]").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    alert("실제 과제 파일을 업로드하면 이곳에 연결할 예정입니다.");
  });
});
