
const PODCASTS = {
  partir: [
    { title: "Nancy, en Lorraine : nos conseils pour partir en week-end et découvrir les trésors d’une ville aux mains d’or", src: "episodes/partir/partir1.wav" },
    { title: "Un week-end à vélo : nos conseils pour découvrir Gérardmer, une escapade en pleine nature dans les Vosges", src: "episodes/partir/partir2.mp3" },
    { title: "Dans les pas de Tintin : nos conseils pour un week-end à Moulinsart, au château de Cheverny, entre Tours et Orléans", src: "episodes/partir/partir1.wav" },
    { title: "Une terre de volcans : nos conseils pour un week-end qui remonte le temps en Ardèche au départ de la grotte Chauvet", src: "episodes/partir/partir1.wav" },
    { title: "Nice : nos conseils pour un week-end sur la Promenade des Anglais comme à la Belle Époque", src: "episodes/partir/partir1.wav" },
    { title: "Brocéliande : nos conseils pour un week-end en Bretagne dans la forêt réelle et légendaire de Merlin", src: "episodes/partir/partir1.wav" },


  ],
  crimes_et_temoignages: [
    { title: "Épisode 1 - Témoignage", src: "episodes/crimes1.mp3" },
    { title: "Épisode 2 - Enquête", src: "episodes/crimes2.mp3" }
  ]
  
};
const welcomePage = document.getElementById("welcome");
const homePage = document.getElementById("home_text");
const podcastPage = document.getElementById("podcast");
const playerPage = document.getElementById("player");
const podcastTitle = document.getElementById("podcastTitle");
const episodesDiv = document.getElementById("episodes");
const audio = document.getElementById("audio");
const episodeTitle = document.getElementById("episodeTitle");
const playPauseBtn = document.getElementById("playpause");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");
const PODCAST_DESCRIPTIONS = {
  partir: "Partez à la découverte de voyages et aventures à travers le monde.",
  crimes_et_temoignages: "Témoignages et enquêtes sur des affaires criminelles passionnantes.",
};
const playDemoBtn = document.getElementById("playpausedemo");
const demoAudio = new Audio("episodes/partir/demo_partir.mp3");

let currentPodcast = null;


function showPodcast(name) {
  currentPodcast = name;
  homePage.classList.add("hidden");
  podcastPage.classList.remove("hidden");
  
  // changer le background selon le podcast
  const backgrounds = {
    partir: "img/partir/background_partir.png",
    crimes_et_temoignages: "img/crimes/background_crimes.png"
  };
  document.body.style.backgroundImage = `url("${backgrounds[name] || 'img/commun/fond_flou1.png'}")`;


  // toujours slashes, pas backslashes, + anti-cache
  document.documentElement.style.backgroundImage =
    `url("${backgrounds[name] || 'img/commun/fond_flou1.png'}?v=${Date.now()}")`;

  
  // Titres des podcasts
  const titles = {
    partir: "Partir, des bons plans pour des week-ends en France",
    crimes_et_temoignages: "Crimes et témoignages",
  };
  podcastTitle.textContent = titles[name] || "Podcast";

  // Descriptions des podcasts
  const descriptions = {
    partir: 'Pour voyager et découvrir la France, il y a les bons plans “tourisme” qu’on voit partout dans les guides ou sur les réseaux sociaux et ceux que seuls les gens du coin connaissent. Ecoutez "Partir", le podcast "ici", pour organiser vos prochains week-ends "tourisme" en moins de 15 minutes.',
    crimes_et_temoignages: "Des faits divers glaçants racontés par ceux qui les ont vécus",
  };
  document.getElementById("podcastDesc").textContent = descriptions[name] || "";

  // Images associées
  const images = {
    partir: "img/partir/400x400.png",
    crimes_et_temoignages: "img/partir/400x400.png"
  };
  document.getElementById("podcastImage").src = images[name] || "";


  // Liste des épisodes
  episodesDiv.innerHTML = "";
  PODCASTS[name].forEach((ep, idx) => {
    const btn = document.createElement("button");
    btn.className = "episodeBtn";
    btn.textContent = ep.title;
    btn.onclick = () => playEpisode(ep);
    episodesDiv.appendChild(btn);
    welcome.classList.add("hidden");
  });
}

function stopAllAudios() {
  // Stop l'audio principal
  if (!audio.paused) {
    audio.pause();
    playPauseBtn.textContent = "▶";
  }
  // Stop la démo
  if (!demoAudio.paused) {
    demoAudio.pause();
    playDemoBtn.textContent = "▶ Écouter";
  }
  // Remet à zéro si tu veux
  demoAudio.currentTime = 0;
  audio.currentTime = 0;
}
function playEpisode(ep) {
  stopAllAudios(); // ← stop tout audio avant d’en lancer un nouveau
  podcastPage.classList.add("hidden");
  playerPage.classList.remove("hidden");
  episodeTitle.textContent = ep.title;
  audio.src = ep.src;
  audio.pause(); // On ne lance pas automatiquement
}

playDemoBtn.addEventListener("click", () => {
  // Si l'audio démo est en train de jouer, on pause
  if (!demoAudio.paused) {
    demoAudio.pause();
    playDemoBtn.textContent = "▶ Écouter";
    stopAllAudios();
  } else {
    // Si un autre audio est en train de jouer, on le stop
    if (!audio.paused) {
      audio.pause();
      playPauseBtn.textContent = "▶";
    }
    demoAudio.play();
    playDemoBtn.textContent = "⏸";
  }
});

demoAudio.addEventListener("ended", () => {
  playDemoBtn.textContent = "▶ Écouter";
  stopAllAudios();
});




function goHome() {
  stopAllAudios(); // ← stop tout audio avant d’en lancer un nouveau
  podcastPage.classList.add("hidden");
  homePage.classList.remove("hidden");
  welcome.classList.remove("hidden");

  // Remettre le fond par défaut
  document.body.style.backgroundImage = 'url("img/commun/fond_flou1.png")';
}

function closePlayer() {
  stopAllAudios(); // ← stop tout audio avant d’en lancer un nouveau
  
  playerPage.classList.add("hidden");
  podcastPage.classList.remove("hidden");
  audio.pause();
  playPauseBtn.textContent = "▶";
  resetProgress();
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
    playPauseBtn.textContent = "⏸"; // Affiche pause
  } else {
    audio.pause();
    playPauseBtn.textContent = "▶"; // Affiche play
  }
}

function resetProgress() {
  audio.currentTime = 0;          // Remet la lecture au début
  progress.style.width = "0%";    // Remet la barre visuelle à 0
}

// Fonction pour formater en mm:ss
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}


// Mettre à jour aussi quand l'audio finit
audio.addEventListener("ended", () => {
  playPauseBtn.textContent = "▶";
});
function seek(seconds) {
  audio.currentTime += seconds;
}

/* Orientation lock si dispo */
if (screen.orientation && screen.orientation.lock) {
  screen.orientation.lock("portrait").catch(err => {
    console.log("Orientation non verrouillée :", err);
  });
}


const progressContainer = document.getElementById("progressContainer");
const progress = document.getElementById("progress");

// Mise à jour de la barre au fil du temps
audio.addEventListener("timeupdate", () => {
  const pourcentage = (audio.currentTime / audio.duration) * 100;
  progress.style.width = `${pourcentage}%`;
});

// Cliquer pour naviguer dans la piste
progressContainer.addEventListener("click", (e) => {
  const largeur = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const nouveauTemps = (clickX / largeur) * audio.duration;
  audio.currentTime = nouveauTemps;
});

// Quand le fichier est chargé → affiche la durée totale
audio.addEventListener("loadedmetadata", () => {
  durationDisplay.textContent = formatTime(audio.duration);
});

// Mise à jour du temps courant
audio.addEventListener("timeupdate", () => {
  currentTimeDisplay.textContent = formatTime(audio.currentTime);
});
