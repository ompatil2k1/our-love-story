/* One segment player per document, using the page's existing audio element. */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";
    const audio = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicToggle");
    const title = document.getElementById("musicTitle");
    const pageSong = window.LoveData?.getCurrentPageSong();
    let song;

    function hideControl() {
        if (button) button.hidden = true;
        if (title) title.hidden = true;
    }

    if (!audio || !pageSong?.file) {
        hideControl();
        return;
    }

    let enabled = true;
    let active = true;
    let blocked = false;
    let request = 0;
    let start = 0;
    let end = Infinity;
    const waitsForChoice = ["proposal", "marry"].includes(pageSong.page);

    function render() {
        if (!song) return;
        const label = [song.title, song.artist].filter(Boolean).join(" — ");
        const playing = !audio.paused && !audio.ended;
        if (button) {
            button.setAttribute("aria-label", (playing ? "Pause " : "Play ") + label);
            button.setAttribute("aria-pressed", String(playing));
            button.classList.toggle("playing", playing);
            button.title = label;
            // Keep the existing title span and responsive layout intact.
            if (button.firstChild?.nodeType === Node.TEXT_NODE) {
                button.firstChild.textContent = playing ? "Ⅱ " : "▶ ";
            }
        }
        if (title) title.textContent = label;
    }

    async function resumeIfEnabled() {
        if (!song || !enabled || !active || audio.error) return;
        const attempt = ++request;
        blocked = false;
        try {
            if (audio.readyState && (audio.currentTime < start || audio.currentTime >= end)) {
                audio.currentTime = start;
            }
            await audio.play();
        } catch (error) {
            if (attempt === request) {
                blocked = error.name === "NotAllowedError";
                if (error.name === "NotSupportedError") hideControl();
            }
        }
    }

    function play() {
        enabled = true;
        return resumeIfEnabled();
    }

    function pause() {
        enabled = false;
        ++request;
        blocked = false;
        audio.pause();
        render();
    }

    function toggle() {
        return audio.paused ? play() : pause();
    }

    function setVolume(value) {
        if (Number.isFinite(value)) audio.volume = Math.min(1, Math.max(0, value));
    }

    function stop() {
        pause();
        if (audio.readyState) audio.currentTime = start;
    }

    audio.addEventListener("loadedmetadata", () => {
        end = Math.min(song.end ?? Infinity, audio.duration);
        start = Math.max(0, song.start ?? 0);
        if (start >= end) start = 0;
        audio.currentTime = start;
    });
    audio.addEventListener("timeupdate", () => {
        if (!audio.paused && audio.currentTime >= end) audio.currentTime = start;
    });
    audio.addEventListener("ended", resumeIfEnabled);
    audio.addEventListener("play", render);
    audio.addEventListener("pause", render);
    audio.addEventListener("error", hideControl);
    button?.addEventListener("click", toggle);

    function retry(event) {
        if (blocked && !button?.contains(event.target)) resumeIfEnabled();
    }
    document.addEventListener("click", retry, true);
    document.addEventListener("keydown", retry, true);
    let restore = false;
    window.addEventListener("pagehide", () => {
        restore = enabled && (!audio.paused || blocked);
        active = false;
        ++request;
        audio.pause();
    });
    window.addEventListener("pageshow", event => {
        active = true;
        if (event.persisted && restore) resumeIfEnabled();
    });

    // The proposal and marriage handlers select a track in the button gesture.
    function startSong(id = pageSong.id) {
        const selected = window.LoveData.getSong(id);
        if (!selected?.file || selected === song) return;
        ++request;
        audio.pause();
        song = selected;
        start = song.start ?? 0;
        end = song.end ?? Infinity;
        setVolume(song.volume ?? 0.25);
        audio.src = song.file;
        if (button) button.hidden = false;
        if (title) title.hidden = false;
        render();
        return play();
    }

    window.LoveMusic = { play, pause, toggle, stop, setVolume, resumeIfEnabled, startSong };
    audio.loop = false;
    if (waitsForChoice) hideControl();
    else startSong();
}, { once: true });
