
const songs = [
    {
        title: "Alexandra",
        artist: "Reality Club",
        spotify: "https://open.spotify.com/embed/album/4gyqy1JVGONTWlvltioLxz?utm_source=generator&theme=0"
    },
    {
        title: "The Art of Chasing You",
        artist: "Magnolia Celebration",
        spotify: "https://open.spotify.com/embed/track/7HwHo4TOJzqcX9scDN7YCB?utm_source=generator&theme=0"
    },
    {
        title: "Dito Sa'kin",
        artist: "Earl Agustin",
        spotify: "https://open.spotify.com/embed/album/23xK9zJT0znRZLwhIw3pEQ?utm_source=generator&theme=0"
    },
    {
        title: "Aya",
        artist: "Earl Agustin",
        spotify: "https://open.spotify.com/embed/album/3H0LADPurgxZ61MXge7EpR?utm_source=generator&theme=0"
    }
];

const player = document.getElementById("spotify-player");
const currentTitle = document.getElementById("current-title");
const currentArtist = document.getElementById("current-artist");

const rows = document.querySelectorAll("tbody tr");
const playButtons = document.querySelectorAll(".play-button");

function selectSong(index) {
    const song = songs[index];

    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;

    // Load the selected Spotify player
    player.src = song.spotify;

    // Highlight the selected song
    rows.forEach((row, rowIndex) => {
        row.classList.toggle("active", rowIndex === index);
    });
}

// Play buttons
playButtons.forEach(button => {
    button.addEventListener("click", () => {
        const index = Number(button.dataset.index);
        selectSong(index);
    });
});
