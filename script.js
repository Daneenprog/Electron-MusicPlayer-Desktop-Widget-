const audio = document.getElementById("audio");
const fileInput = document.getElementById("fileInput");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const loadBtn = document.getElementById("loadBtn");

const reelLeft = document.getElementById("reelLeft");
const reelRight = document.getElementById("reelRight");
const tapeFill = document.getElementById("tapeFill");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const label = document.querySelector(".label");

let playlist = [];
let currentIndex = -1;

function parseFileName(file) {
  const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
  const parts = nameWithoutExt.split(" - ");
  if (parts.length >= 2) {
    return { artist: parts[0].trim(), title: parts.slice(1).join(" - ").trim() };
  }
  return { artist: "unknown artist", title: nameWithoutExt };
}

function loadTrack(index) {
  if (index < 0 || index >= playlist.length) return;
  currentIndex = index;

  const file = playlist[currentIndex];
  const { title, artist } = parseFileName(file);
  trackTitle.textContent = title;
  trackArtist.textContent = artist;

  audio.src = URL.createObjectURL(file);
  audio.play();
}

function setPlayingState(isPlaying) {
  playBtn.textContent = isPlaying ? "\u275A\u275A" : "\u25B6";
  playBtn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
  reelLeft.classList.toggle("spinning", isPlaying);
  reelRight.classList.toggle("spinning", isPlaying);
}

fileInput.addEventListener("change", (e) => {
  const files = Array.from(e.target.files);
  if (files.length === 0) return;

  playlist = files;
  loadTrack(0);
});

loadBtn.addEventListener("click", () => fileInput.click());
label.addEventListener("click", () => {
  if (playlist.length === 0) fileInput.click();
});

playBtn.addEventListener("click", () => {
  if (playlist.length === 0) {
    fileInput.click();
    return;
  }
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

prevBtn.addEventListener("click", () => {
  if (playlist.length === 0) return;
  const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
  loadTrack(prevIndex);
});

nextBtn.addEventListener("click", () => {
  if (playlist.length === 0) return;
  const nextIndex = (currentIndex + 1) % playlist.length;
  loadTrack(nextIndex);
});

audio.addEventListener("play", () => setPlayingState(true));
audio.addEventListener("pause", () => setPlayingState(false));
audio.addEventListener("ended", () => nextBtn.click());

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const progress = (audio.currentTime / audio.duration) * 100;
  tapeFill.style.width = `${progress}%`;
});
