/* Times are seconds. Set file to the actual asset path when adding a missing song.
   To swap a page's song, move its page, end and volume settings to another entry. */
window.LoveData = window.LoveData || {};
window.LoveData.songs = [
    { page: "password", id: "tu-hu-hau", title: "Tu Hu Hau", file: "assets/songs/tu-hi-hau.mp3", start: 35, end: 110, volume: 0.15 },
    { page: "home", id: "apna-bana-le", title: "Apna Bana Le", file: "assets/songs/apna-bana-le.mp3", start: 15, end: 100, volume: 0.30 },
    { page: "gallery", id: "raatan-lambiyan", mood: "Emotional", title: "Raatan Lambiyan", artist: "Jubin Nautiyal & Asees Kaur", file: "assets/songs/raatan-lambiyan.mp3", start: 0, end: 90, volume: 0.30 },
    { page: "dreams", id: "shayad", title: "Shayad", file: "assets/songs/shayad.mp3", start: 0, end: 85, volume: 0.25 },
    { page: "story", id: "tere-sang", title: "Tere Sang", file: "assets/songs/tere-sang.mp3", start: 16, end: 100, volume: 0.30 },
    { page: "poems", id: "hrudayat", title: "Hrudayat", file: "assets/songs/hrudauat.mp3", start: 15, end: 100, volume: 0.30 },
    { page: "proposal", id: "ishq-wala-love", title: "Ishq Wala Love", file: "assets/songs/ishq-wala-love.mp3", start: 5, end: 95, volume: 0.25 },
    { page: "marry", id: "tera-hone-laga-hoon", title: "Tera Hone Laga Hoon", file: "assets/songs/tera-hone-laga-hoon.mp3", start: 25, end: 110, volume: 0.30 },
    { id: "raabta", mood: "Romantic", title: "Raabta", artist: "Arijit Singh", file: "assets/songs/raabta.mp3", start: 5 },
    { id: "kadhi-tu", mood: "Sweet", title: "Kadhi Tu", file: "assets/songs/kadhi-tu.mp3", start: 5 },
    { id: "saibo", mood: "Sweet", title: "Saibo", artist: "Shreya Ghoshal & Tochi Raina", file: "assets/songs/saibo.mp3" },
    { id: "iktara", mood: "Dreamy", title: "Iktara", artist: "Kavita Seth", file: "assets/songs/iktara.mp3" },
    { id: "mitwaa", title: "Mitwaa", file: "assets/songs/mitwaa.mp3", start: 10 },
    { id: "beautiful-in-white", mood: "Wedding", title: "Beautiful in White", artist: "Shane Filan - Piano Cover", file: "assets/songs/beautiful-in-white.mp3" }
];

// Limit long effects to a single short cue for each interaction.
window.LoveData.sounds = [
    { id: "intro", file: "assets/sounds/soft-music.mp3", volume: 0.15, seconds: 4 },
    { id: "click", file: "assets/sounds/page-transition.mp3", volume: 0.15, seconds: 0.25 },
    { id: "page-transition", file: "assets/sounds/page-transition.mp3", volume: 0.15, seconds: 0.4 },
    { id: "success", file: "assets/sounds/sparkle.mp3", volume: 0.25, seconds: 0.7 },
    { id: "heartbeat", file: "assets/sounds/heartbeat.mp3", volume: 1, seconds: 3 },
    { id: "celebration", file: "assets/sounds/celebration.mp3", volume: 0.40 },
    { id: "sparkle", file: "assets/sounds/sparkle.mp3", volume: 0.15, seconds: 0.8 }
];

Object.assign(window.LoveData, {
    getSong(id) { return this.songs.find(song => song.id === id) || null; },
    getSongByPage(page) { return this.songs.find(song => song.page === page) || null; },
    getSongSettings(page) { return this.getSongByPage(page); },
    getAllSongs() { return this.songs; },
    getAllSounds() { return this.sounds; },
    getSound(id) { return this.sounds.find(sound => sound.id === id) || null; },
    getSongsByMood(mood) { return this.songs.filter(song => song.mood?.toLowerCase() === mood.toLowerCase()); },
    getSongsByPage(page) { return this.songs.filter(song => song.page === page); },
    getCurrentPage() { return location.pathname.split("/").pop().replace(/\.html$/i, "").toLowerCase() || "index"; },
    getCurrentPageSong() { return this.getSongByPage(this.getCurrentPage()); }
});
