// ===== 16 SONGS =====
const songs = [
  { title: "Hum",                  artist: "Murtaza Qizilbash",               file: "songs/hum.mp3",                cover: "covers/hum.jpg" },
  { title: "Tum",                  artist: "Murtaza Qizilbash",               file: "songs/tum.mp3",                cover: "covers/tum.jpg" },
  { title: "Teri Taarifein",       artist: "Harsh Chauhan",                   file: "songs/teri-taarifein.mp3",     cover: "covers/teri-taarifein.jpg" },
  { title: "Bhool",                artist: "Murtaza Qizilbash",               file: "songs/bhool.mp3",              cover: "covers/bhool.jpg" },
  { title: "Heer",                 artist: "Ali Raza & Shjr",                 file: "songs/heer.mp3",               cover: "covers/heer.jpg" },
  { title: "Dil Mere",             artist: "The Local Train",                 file: "songs/dil-mere.mp3",           cover: "covers/dil-mere.jpg" },
  { title: "Saiyaara",             artist: "Tanishk Bagchi, Faheem A, Arslan N", file: "songs/saiyaara.mp3",       cover: "covers/saiyaara.jpg" },
  { title: "Darkhast",             artist: "Arijit Singh & Sunidhi Chauhan",  file: "songs/darkhast.mp3",           cover: "covers/darkhast.jpg" },
  { title: "Mat Aazma Re",         artist: "KK and Pritam Chakraborty",       file: "songs/mat-azma-re.mp3",        cover: "covers/mat-azma-re.jpg" },
  { title: "Behkana",              artist: "Ali Tariq & Harshdeep Kaur",      file: "songs/behkana.mp3",            cover: "covers/behkana.jpg" },
  { title: "Chogada Tara",         artist: "Darshan Raval",                   file: "songs/chogada-tara.mp3",       cover: "covers/chogada-tara.jpg" },
  { title: "Barbaad",              artist: "Jubin Nautiyal",                  file: "songs/barbaad.mp3",            cover: "covers/barbaad.jpg" },
  { title: "Humraah",              artist: "Sachet Tandon",                   file: "songs/humraah.mp3",            cover: "covers/humraah.jpg" },
  { title: "Rabba Mehar Kari",     artist: "Darshan Raval",                   file: "songs/rabba-mehar-kari.mp3",   cover: "covers/rabba-mehar-kari.jpg" },
  { title: "Toota Jo Kabhi Tara",  artist: "Atif Aslam, Sumedha Karmahe",     file: "songs/toota-jo-kabhi-tara.mp3", cover: "covers/toota.jpg" },
  { title: "Tum Ho Toh",           artist: "Vishal Mishra",                   file: "songs/tum-ho-toh.mp3",         cover: "covers/tum-ho-toh.jpg" }
];

const DEFAULT_COVER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Crect width='180' height='180' fill='%231e1e2e'/%3E%3Ccircle cx='90' cy='90' r='40' fill='%238b5cf6' opacity='0.4'/%3E%3Ccircle cx='90' cy='90' r='15' fill='%238b5cf6'/%3E%3C/svg%3E";

let currentIndex = 0;
let isPlaying    = false;
let isShuffle    = false;
let isRepeat     = false;
const likedSongs = new Set();

// DOM refs
const audio         = document.getElementById("audio");
const albumArt      = document.getElementById("album-art");
const songTitleEl   = document.getElementById("song-title");
const songArtistEl  = document.getElementById("song-artist");
const currentTimeEl = document.getElementById("current-time");
const totalTimeEl   = document.getElementById("total-time");
const progressBar   = document.getElementById("progress-bar");
const progressFill  = document.getElementById("progress-fill");
const btnPlayMain   = document.getElementById("btn-play-main");
const btnPlay       = document.getElementById("btn-play");
const playIconMain  = document.getElementById("play-icon-main");
const playIcon      = document.getElementById("play-icon");
const btnPrev       = document.getElementById("btn-prev");
const btnNext       = document.getElementById("btn-next");
const btnShuffle    = document.getElementById("btn-shuffle");
const btnRepeat     = document.getElementById("btn-repeat");
const volumeSlider  = document.getElementById("volume-slider");
const likeBtnMain   = document.getElementById("like-btn-main");
const searchInput   = document.getElementById("search-input");
const searchClear   = document.getElementById("search-clear");
const songList      = document.getElementById("song-list");
const libraryList   = document.getElementById("library-list");
const likedList     = document.getElementById("liked-list");
const noResults     = document.getElementById("no-results");
const noResultsText = document.getElementById("no-results-text");
const noLiked       = document.getElementById("no-liked");
const songCount     = document.getElementById("song-count");
const themeToggle   = document.getElementById("theme-toggle");
const themeIcon     = document.getElementById("theme-icon");

// Navigation
const navItems = document.querySelectorAll('.nav-item');
const views = {
    home: document.getElementById('view-home'),
    library: document.getElementById('view-library'),
    liked: document.getElementById('view-liked')
};

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        const view = item.dataset.view;
        Object.keys(views).forEach(key => {
            views[key].style.display = key === view ? 'flex' : 'none';
        });
        if (view === 'library') renderLibrary();
        if (view === 'liked') renderLiked();
    });
});

// ----- THEME -----
let darkMode = localStorage.getItem('sonara-theme') !== 'light';
applyTheme();

themeToggle.addEventListener('click', () => {
    darkMode = !darkMode;
    applyTheme();
    localStorage.setItem('sonara-theme', darkMode ? 'dark' : 'light');
});

function applyTheme() {
    if (darkMode) {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    } else {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    }
}

// ----- LOAD SONG -----
function loadSong(index, autoplay = false) {
    const song = songs[index];
    songTitleEl.textContent  = song.title;
    songArtistEl.textContent = song.artist;
    audio.src = song.file;

    albumArt.src = DEFAULT_COVER;
    const img = new Image();
    img.onload = () => { albumArt.src = song.cover; };
    img.src = song.cover;

    progressFill.style.width  = "0%";
    currentTimeEl.textContent = "0:00";
    totalTimeEl.textContent   = "0:00";

    audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audio.duration);
    }, { once: true });

    updateLikeUI();
    highlightActiveSong();

    if (autoplay) {
        audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
}

// ----- PLAY / PAUSE -----
function togglePlay() {
    if (isPlaying) {
        audio.pause();
        setPlaying(false);
    } else {
        audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
}

function setPlaying(state) {
    isPlaying = state;
    const icon = state ? "fa-solid fa-pause" : "fa-solid fa-play";
    if (playIconMain) playIconMain.className = icon;
    if (playIcon) playIcon.className = icon;
    highlightActiveSong();
}

btnPlayMain.addEventListener('click', togglePlay);
btnPlay.addEventListener('click', togglePlay);

// ----- NEXT / PREV -----
btnNext.addEventListener('click', nextSong);
btnPrev.addEventListener('click', prevSong);

function nextSong() {
    if (isShuffle) {
        let r;
        do { r = Math.floor(Math.random() * songs.length); } while (songs.length > 1 && r === currentIndex);
        currentIndex = r;
    } else {
        currentIndex = (currentIndex + 1) % songs.length;
    }
    loadSong(currentIndex, isPlaying);
}

function prevSong() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex, isPlaying);
}

// ----- SHUFFLE / REPEAT -----
btnShuffle.addEventListener('click', () => {
    isShuffle = !isShuffle;
    btnShuffle.classList.toggle('active-btn', isShuffle);
});

btnRepeat.addEventListener('click', () => {
    isRepeat   = !isRepeat;
    audio.loop = isRepeat;
    btnRepeat.classList.toggle('active-btn', isRepeat);
});

// ----- PROGRESS -----
audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width  = pct + "%";
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('ended', () => {
    if (!isRepeat) nextSong();
});

progressBar.addEventListener('click', (e) => {
    if (!audio.duration) return;
    const rect = progressBar.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
});

// ----- VOLUME -----
volumeSlider.addEventListener('input', () => {
    audio.volume = parseFloat(volumeSlider.value);
});

// ----- LIKE -----
likeBtnMain.addEventListener('click', () => {
    toggleLike(currentIndex, likeBtnMain);
});

function toggleLike(index, btn) {
    if (likedSongs.has(index)) {
        likedSongs.delete(index);
        btn.classList.remove('liked');
        btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    } else {
        likedSongs.add(index);
        btn.classList.add('liked');
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    }
    updateLikeUI();
    renderSongList(songs);
    renderLibrary();
    renderLiked();
}

function updateLikeUI() {
    if (likedSongs.has(currentIndex)) {
        likeBtnMain.classList.add('liked');
        likeBtnMain.innerHTML = '<i class="fa-solid fa-heart"></i>';
    } else {
        likeBtnMain.classList.remove('liked');
        likeBtnMain.innerHTML = '<i class="fa-regular fa-heart"></i>';
    }
}

// ----- SEARCH (English) -----
searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    searchClear.style.display = q ? 'block' : 'none';

    if (!q) {
        noResults.style.display = 'none';
        renderSongList(songs);
        return;
    }

    const filtered = songs.filter(s =>
        s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
        songList.innerHTML = '';
        noResults.style.display = 'block';
        noResultsText.textContent = `No results found for "${searchInput.value}"`;
    } else {
        noResults.style.display = 'none';
        renderSongList(filtered);
    }
});

searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.style.display = 'none';
    noResults.style.display = 'none';
    renderSongList(songs);
});

// ----- RENDER FUNCTIONS (with thumbnails) -----
function renderSongList(list, container = songList) {
    container.innerHTML = '';
    if (container === songList) {
        songCount.textContent = list.length + ' songs';
    }

    list.forEach((song, idx) => {
        const realIndex = songs.indexOf(song);
        const item = document.createElement('div');
        item.className = 'song-item' + (realIndex === currentIndex ? ' active' : '');
        item.dataset.index = realIndex;

        const isLiked = likedSongs.has(realIndex);

        // Use cover image or fallback to DEFAULT_COVER
        const coverSrc = song.cover || DEFAULT_COVER;

        item.innerHTML = `
            <img class="song-thumb" src="${coverSrc}" alt="${song.title}" onerror="this.src='${DEFAULT_COVER}'" />
            <div class="info">
                <div class="title">${song.title}</div>
                <div class="artist">${song.artist}</div>
            </div>
            <div class="actions">
                <button class="like-btn ${isLiked ? 'liked' : ''}" title="Like">
                    <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <button class="play-btn-small" title="Play">
                    <i class="fa-solid ${realIndex === currentIndex && isPlaying ? 'fa-pause' : 'fa-play'}"></i>
                </button>
            </div>
        `;

        item.querySelector('.play-btn-small').addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentIndex === realIndex) {
                togglePlay();
            } else {
                currentIndex = realIndex;
                loadSong(realIndex, true);
            }
        });

        item.querySelector('.like-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleLike(realIndex, e.currentTarget);
        });

        item.addEventListener('click', () => {
            currentIndex = realIndex;
            loadSong(realIndex, true);
        });

        container.appendChild(item);
    });
}

function renderLibrary() {
    libraryList.innerHTML = '';
    if (songs.length === 0) return;
    renderSongList(songs, libraryList);
}

function renderLiked() {
    const liked = songs.filter((_, i) => likedSongs.has(i));
    likedList.innerHTML = '';
    if (liked.length === 0) {
        noLiked.style.display = 'block';
        return;
    }
    noLiked.style.display = 'none';
    renderSongList(liked, likedList);
}

function highlightActiveSong() {
    document.querySelectorAll('.song-item').forEach(el => {
        const idx = parseInt(el.dataset.index);
        el.classList.toggle('active', idx === currentIndex);
        const playBtn = el.querySelector('.play-btn-small i');
        if (playBtn) {
            playBtn.className = (idx === currentIndex && isPlaying) ? 'fa-solid fa-pause' : 'fa-solid fa-play';
        }
    });
}

// ----- UTILITY -----
function formatTime(secs) {
    if (isNaN(secs) || !isFinite(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, "0");
    return m + ":" + s;
}

// ----- KEYBOARD SHORTCUTS -----
document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.code === "Space")           { e.preventDefault(); togglePlay(); }
    else if (e.code === "ArrowRight") nextSong();
    else if (e.code === "ArrowLeft")  prevSong();
    else if (e.code === "ArrowUp")    { audio.volume = Math.min(1, audio.volume + 0.1); volumeSlider.value = audio.volume; }
    else if (e.code === "ArrowDown")  { audio.volume = Math.max(0, audio.volume - 0.1); volumeSlider.value = audio.volume; }
    else if (e.code === "KeyL")       toggleLike(currentIndex, likeBtnMain);
});

// ----- INIT -----
loadSong(0, false);
renderSongList(songs);
audio.volume = parseFloat(volumeSlider.value);