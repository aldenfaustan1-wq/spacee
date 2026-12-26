
const planets = {
  mercury: {
    name: "Merkurius",
    icon: "⚫",
    description: "Merkurius adalah planet terkecil dan planet yang paling dekat dengan Matahari..",
    diameter: "4,879 km",
    day: "59 Bumi days",
    moons: "0",
    temperature: "167°C",
    fact: "Merkurius menyelesaikan satu orbit mengelilingi Matahari hanya dalam 88 hari Bumi."
  },

  venus: {
    name: "Venus",
    icon: "🟠",
    description: "Venus adalah planet terpanas di tata surya kita, dengan atmosfer yang tebal..",
    diameter: "12,104 km",
    day: "243 Bumi days",
    moons: "0",
    temperature: "464°C",
    fact: "Venus berotasi ke arah yang berlawanan dengan sebagian besar planet."
  },

  earth: {
    name: "Bumi",
    icon: "🌍",
    description: "Bumi adalah planet tempat tinggal kita dan satu-satunya dunia yang diketahui mendukung kehidupan.",
    diameter: "12,742 km",
    day: "24 jam",
    moons: "1",
    temperature: "15°C",
    fact: "Sekitar 71% permukaan Bumi tertutup oleh air."
  },

  mars: {
    name: "Mars",
    icon: "🔴",
    description: "Mars dikenal sebagai Planet Merah karena permukaannya yang kemerahan..",
    diameter: "6,779 km",
    day: "24.6 jam",
    moons: "2",
    temperature: "-65°C",
    fact: "Mars memiliki gunung berapi terbesar yang diketahui di tata surya, yaitu Olympus Mons.."
  },

  jupiter: {
    name: "Jupiter",
    icon: "🟤",
    description: "Jupiter adalah planet terbesar di tata surya kita.",
    diameter: "139,820 km",
    day: "9.9 jam",
    moons: "95",
    temperature: "-110°C",
    fact: "Jupiter memiliki badai raksasa yang disebut Bintik Merah Raksasa."
  },

  saturn: {
    name: "Saturn",
    icon: "🪐",
    description: "Saturnus terkenal dengan sistem cincinnya yang spektakuler.",
    diameter: "116,460 km",
    day: "10.7 jam",
    moons: "146",
    temperature: "-140°C",
    fact: "Cincin Saturnus sebagian besar terdiri dari es dan partikel batuan."
  },

  uranus: {
    name: "Uranus",
    icon: "🔵",
    description: "Uranus adalah raksasa es dengan tampilan berwarna biru kehijauan.",
    diameter: "50,724 km",
    day: "17.2 jam",
    moons: "28",
    temperature: "-195°C",
    fact: "Uranus berotasi dalam posisi miring dibandingkan dengan sebagian besar planet lainnya.."
  },

  neptune: {
    name: "Neptune",
    icon: "🔵",
    description: "Neptunus adalah planet terjauh yang diketahui dari Matahari.",
    diameter: "49,244 km",
    day: "16.1 jam",
    moons: "16",
    temperature: "-200°C",
    fact: "Neptunus memiliki angin yang sangat kuat."
  }
};

// Mengambil elemen HTML
const planetName = document.getElementById("planet-name");
const planetIcon = document.getElementById("planet-icon");
const description = document.getElementById("planet-description");

const diameter = document.getElementById("diameter");
const day = document.getElementById("day");
const moons = document.getElementById("moons");
const temperature = document.getElementById("temperature");
const fact = document.getElementById("planet-fact");

// Fungsi menampilkan informasi planet
function showPlanet(planetKey) {

  const planet = planets[planetKey];

  if (!planet) return;

  planetName.textContent = planet.name;
  planetIcon.textContent = planet.icon;
  description.textContent = planet.description;

  diameter.textContent = planet.diameter;
  day.textContent = planet.day;
  moons.textContent = planet.moons;
  temperature.textContent = planet.temperature;
  fact.textContent = planet.fact;

  // Mengubah tombol yang aktif
  document.querySelectorAll("[data-planet]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.planet === planetKey
    );
  });
}

// Event klik untuk semua planet
document.querySelectorAll("[data-planet]").forEach(button => {

  button.addEventListener("click", () => {
    showPlanet(button.dataset.planet);
  });

});

// Planet pertama yang ditampilkan
showPlanet("earth");

// Efek bintang di latar belakang
function createStars() {

  const starContainer = document.createElement("div");

  starContainer.style.position = "fixed";
  starContainer.style.inset = "0";
  starContainer.style.pointerEvents = "none";
  starContainer.style.zIndex = "-1";

  for (let i = 0; i < 90; i++) {

    const star = document.createElement("span");

    star.textContent = "·";

    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.color = "white";
    star.style.opacity = Math.random();
    star.style.fontSize = (Math.random() * 8 + 3) + "px";

    starContainer.appendChild(star);
  }

  document.body.prepend(starContainer);
}

createStars();
