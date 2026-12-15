// 1. Dữ liệu đầy đủ 6 Game Modes (dùng 6 video MP4 offline trong ./videos/)
const modes = [
  {
    id: "arcade",
    title: "Arcade Quest",
    desc: "In the new single-player mode ‘Arcade Quest’, players can create their own avatar and conquer their rivals in a variety of different arcades while learning TEKKEN 8 fundamentals and practical techniques.",
    video: "./videos/Arcade-Quest.mp4",
    poster: "./images/mode-arcade.jpg",
  },
  {
    id: "lounge",
    title: "Tekken Fight Lounge",
    desc: "Enter an immersive lobby with four distinct areas: Battle Area, Customization Shop, TEKKEN DOJO, and Beach Area to interact via chat, emotes, and matchmaking.",
    video: "./videos/Fight-Lounge.mp4",
    poster: "./images/mode-lounge.jpg",
  },
  {
    id: "ghost",
    title: "Super Ghost Battle Mode",
    desc: "Go head-to-head with AI-generated ghost data that learns from real player play history, characteristics, and habits.",
    video: "./videos/Super-Ghost-Battle.mp4",
    poster: "./images/mode-ghost.jpg",
  },
  {
    id: "ball",
    title: "Tekken Ball",
    desc: 'First appearing in Tekken 3, the beloved mini game is back and better than ever! Epic battles are "fought" on a beach volleyball court!',
    video: "./videos/Tekken-Ball.mp4",
    poster: "./images/mode-ball.jpg",
  },
  {
    id: "custom",
    title: "Customization Mode",
    desc: "The most in-depth customization in the Tekken series to date. Customize fighters, online avatars, UI elements, and background music.",
    video: "./videos/Customization-Mode.mp4",
    poster: "./images/mode-custom.jpg",
  },
  {
    id: "replays",
    title: "My Replays & Tips",
    desc: "Watch a replay of a match and let the AI pause at key moments to review mistakes, suggest optimal actions, and let you practice on the spot!",
    video: "./videos/My-Replays-and-Tips.mp4",
    poster: "./images/mode-replays.jpg",
  },
];

// 2. Dữ liệu Editions & Platforms
const editions = [
  {
    name: "Advanced Edition",
    badge: "* Digital Only *",
    items: ["Base Game", "3 Additional Playable Characters (Eddy, Lidia, Heihachi)"],
  },
  {
    name: "Deluxe Edition",
    badge: "* Digital Only *",
    items: ["Base Game", "Season 1 & Season 2 Character Pass", "72-Hour Early Access for Future DLC"],
  },
  {
    name: "Ultimate Edition",
    badge: "* Digital Only *",
    items: ["Base Game", "Season 1 & 2 Character & Stage Pass", "Gold Suit Pack (32) & Avatar Skins"],
  },
  {
    name: "Season 3 Pass",
    badge: "* Digital Only *",
    items: ["4 Playable Characters (Kunimitsu, Bob, Roger Jr., Yujiro Hanma)", "Aurora Outfit Pack & 5-Day Early Access"],
  },
];

const platforms = [
  { id: "ps5", name: "PlayStation®5", store: "PlayStation Store" },
  { id: "xbox", name: "XBOX Series X|S", store: "Xbox Store" },
  { id: "steam", name: "Steam", store: "Steam" },
];

// 3. Render & chuyển tab 6 Game Modes (Video MP4 tự động phát)
let activeMode = modes[1].id;
const renderModes = () => {
  document.getElementById("mode-tabs").innerHTML = modes
    .map(
      (m) => `
      <button class="mode-step ${m.id === activeMode ? "active" : ""}" data-id="${m.id}">
        <span class="mode-step__label">${m.title}<span>↓</span></span>
        <span class="mode-step__dot"></span>
      </button>
    `
    )
    .join("");

  const current = modes.find((m) => m.id === activeMode);
  document.getElementById("mode-display").innerHTML = `
    <div class="cyan-frame">
      <video autoplay loop muted playsinline preload="auto" poster="${current.poster}">
        <source src="${current.video}" type="video/mp4" />
      </video>
    </div>
    <div><h3>${current.title}</h3><p class="muted">${current.desc}</p></div>
  `;

  document.querySelectorAll(".mode-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMode = btn.dataset.id;
      renderModes();
    });
  });
};
renderModes();

// 4. Render Editions & chọn Platform
document.getElementById("editions-grid").innerHTML = editions
  .map(
    (ed) => `
    <article class="edition-card">
      <div>
        <span class="edition-badge">${ed.badge}</span>
        <h3>${ed.name}</h3>
        <ul>${ed.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>
      <a href="index.html" class="btn-tekken"><span>Select</span></a>
    </article>
  `
  )
  .join("");

let activePlatform = platforms[0].id;
const renderPlatforms = () => {
  document.getElementById("platform-pills").innerHTML = platforms
    .map((p) => `<button class="pill ${p.id === activePlatform ? "active" : ""}" data-id="${p.id}">${p.name}</button>`)
    .join("");

  const current = platforms.find((p) => p.id === activePlatform);
  document.getElementById("store-btn").innerHTML = `<span>${current.store}</span>`;

  document.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePlatform = btn.dataset.id;
      renderPlatforms();
    });
  });
};
renderPlatforms();

// 5. Validate Form Newsletter
document.getElementById("newsletter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email-input").value.trim();
  const agreed = document.getElementById("agree-input").checked;
  const msg = document.getElementById("form-msg");

  if (!email || !email.includes("@")) {
    msg.style.color = "#ff6b8b";
    msg.textContent = "Please enter a valid email address!";
    return;
  }
  if (!agreed) {
    msg.style.color = "#ff6b8b";
    msg.textContent = "Please agree to the Privacy Policy and Terms of Service!";
    return;
  }

  msg.style.color = "#3fd1e7";
  msg.textContent = `Subscribed ${email} successfully!`;
  e.target.reset();
});
