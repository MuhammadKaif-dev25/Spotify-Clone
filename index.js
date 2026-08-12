
// ---- Global state ----
let allSongs = [];
let currentSongIndex = -1;

// ---- DOM references for the player bar ----
let audio = document.getElementById("audio-player");
let songNameDisplay = document.querySelector(".player-song-name");
let playPauseBtn = document.getElementById("play-pause-btn");
let progressSlider = document.getElementById("progress-slider");
let currentTimeEl = document.getElementById("current-time");
let totalTimeEl = document.getElementById("total-time");
let libraryTitle = document.querySelector(".library-title");

// ---- Fetch songs from a given folder path ----
// folder = "" for the root /songs/ folder, or "pop", "rock", etc. for a subfolder
async function getSongs(folder = "") {
    let url = folder
        ? `http://127.0.0.1:3000/songs/${folder}/`
        : `http://127.0.0.1:3000/songs/music/`;

    let data = await fetch(url);
    let response = await data.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href);
        }
    }
    return songs;
}

// ---- Build the visible song list inside the library ----
function displaySongs(songs) {
    let songList = document.getElementById("song-list");
    songList.innerHTML = "";

    if (songs.length === 0) {
        songList.innerHTML = `<p style="color:#a7a7a7; font-size:14px; padding:12px 0;">No songs found in this album.</p>`;
        return;
    }

    songs.forEach((songUrl) => {
        let fullName = decodeURIComponent(songUrl.split(/[\\/]/).pop());
        let songName = fullName.replace(".mp3", "");
        let songName1 = songName
            .replace("\\songs\\", "")
            .replace("pop\\", "")
            .replace(".mp3", "")
            .replace("Desi\\", "")
            .replace("Music\\", "")
            .replace("HipHop\\", "")
            .replace("Rock\\", "");

        let songItem = document.createElement("div");
        songItem.classList.add("song-item");

        songItem.innerHTML = `
          <div class="song-info">
            <div class="song-icon">🎵</div>
            <div class="song-text">
              <span class="song-name">${songName1}</span>
              <span class="song-artist">Kaif</span>
            </div>
          </div>
          <button class="song-play" data-src="${songUrl}">
            Play Now
            <span class="play-circle">▶</span>
          </button>
        `;

        songList.appendChild(songItem);
    });
}

// ---- Play a song by its index in allSongs ----
function playSongAt(index) {
    if (index < 0 || index >= allSongs.length) return;

    currentSongIndex = index;
    let songUrl = allSongs[index];
    let songName = decodeURIComponent(songUrl.split(/[\\/]/).pop()).replace(
        ".mp3", ""
    );
    let songName1 = songName
            .replace("\\songs\\", "")
            .replace("pop\\", "")
            .replace(".mp3", "")
            .replace("Desi\\", "")
            .replace("Music\\", "")
            .replace("HipHop\\", "")
            .replace("Rock\\", "");


    audio.src = songUrl;
    audio.play();

    songNameDisplay.textContent = songName1;
    playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
}

// ---- Format seconds into "m:ss" ----
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

// ---- Update progress bar + time labels as the song plays ----
audio.addEventListener("timeupdate", () => {
    let percent = (audio.currentTime / audio.duration) * 100 || 0;
    progressSlider.value = percent;
    progressSlider.style.setProperty("--progress", `${percent}%`);
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
    totalTimeEl.textContent = formatTime(audio.duration);
});

// ---- Let the user drag the slider to seek ----
progressSlider.addEventListener("input", () => {
    let seekTime = (progressSlider.value / 100) * audio.duration;
    audio.currentTime = seekTime;
});

// ---- Play / Pause button ----
playPauseBtn.addEventListener("click", () => {
    if (!audio.src) return;

    if (audio.paused) {
        audio.play();
        playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
        audio.pause();
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
});

// ---- Next / Previous buttons ----
document.getElementById("next-btn").addEventListener("click", () => {
    playSongAt(currentSongIndex + 1);
});

document.getElementById("prev-btn").addEventListener("click", () => {
    playSongAt(currentSongIndex - 1);
});

// ---- One delegated listener for all "Play Now" buttons in the library ----
document.getElementById("song-list").addEventListener("click", (e) => {
    let playBtn = e.target.closest(".song-play");
    if (!playBtn) return;

    let clickedUrl = playBtn.dataset.src;
    let index = allSongs.indexOf(clickedUrl);
    playSongAt(index);
});

// ---- Update the library header to show which album is active ----
function updateLibraryTitle(albumName, songCount) {
    libraryTitle.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
        <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 6.1A3.49 3.49 0 0 0 12 2.5a3.49 3.49 0 0 0-3.5 3.6A3.49 3.49 0 0 0 12 9.5a3.49 3.49 0 0 0 3.5-3.4zm-6 7.9A3.49 3.49 0 0 0 6 10.5a3.49 3.49 0 0 0-3.5 3.6A3.49 3.49 0 0 0 6 17.5a3.49 3.49 0 0 0 3.5-3.5zm6 0A3.49 3.49 0 0 0 12 10.5a3.49 3.49 0 0 0-3.5 3.6A3.49 3.49 0 0 0 12 17.5a3.49 3.49 0 0 0 3.5-3.5zm6 0A3.49 3.49 0 0 0 18 10.5a3.49 3.49 0 0 0-3.5 3.6A3.49 3.49 0 0 0 18 17.5a3.49 3.49 0 0 0 3.5-3.5z" fill="currentColor"/>
      </svg>
      ${albumName} <span style="color:#a7a7a7; font-weight:400; font-size:13px;">(${songCount})</span>
    `;
}

// ---- Click an album card: fetch that folder's songs and display them ----
document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", async () => {
        let albumFolder = card.dataset.album; // e.g. "pop", "rock", "desi"
        let albumDisplayName = card.querySelector(".card-title").textContent;

        let songs = await getSongs(albumFolder);
        allSongs = songs; // update global list so next/prev/play all use this album's songs
        currentSongIndex = -1; // reset position since it's a new list
        displaySongs(songs);
        updateLibraryTitle(albumDisplayName, songs.length);
    });
});

// ---- Entry point: load all songs (root folder) by default on page load ----
async function main() {
    let songs = await getSongs(); // no folder = root /songs/ folder
    allSongs = songs;
    displaySongs(songs);
    updateLibraryTitle("Your Library", songs.length);
}

main();
