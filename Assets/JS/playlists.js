// ============================================================
//  PLAYLISTS — edit this array to change the cards.
//  Replace each `spotify` link with your real playlist URL.
// ============================================================
const SPOTIFY_PLACEHOLDER =
  "https://open.spotify.com/playlist/3OIZuU4ETQYVBRM3gao6mn?pt=961215fc23b13f7a317ef5a37ab5ecd6";

const playlists = [
  {
    theme: "pl-blue",
    tag: "Wed & Thu · Main Stage",
    title: "Main Stage Nights",
    spotify: SPOTIFY_PLACEHOLDER, // ← swap for playlist 1
    artists: [
      { name: "The Kid LAROI", img: "Assets/Artist Img/The Kid Laroi.png" },
      { name: "Lil Yachty", img: "Assets/Artist Img/lil Yachty.png" },
      { name: "Tate McRae", img: "Assets/Artist Img/Tate McRae.png" },
      { name: "Justin Bieber", img: "Assets/Artist Img/Justin-Bieber.png" },
    ],
    tracks: [
      { song: "July", artist: "The Kid LAROI" },
      { song: "A PERFECT", artist: "The Kid LAROI" },
      { song: "THANK GOD", artist: "The Kid LAROI" },
      { song: "Wont Diss You", artist: "Lil Yachty" },
      { song: "Strike (Holster)", artist: "Lil Yachty" },
      { song: "sAy sOMETHINg", artist: "Lil Yachty" },
      { song: "Siren sounds", artist: "Tate McRae" },
      { song: "Means I care", artist: "Tate McRae" },
      { song: "Revolving door", artist: "Tate McRae" },
      { song: "405", artist: "Justin Bieber" },
      { song: "TOO LATE", artist: "Justin Bieber" },
      { song: "ALL I CAN TAKE", artist: "Justin Bieber" },
    ],
  },
  {
    theme: "pl-orange",
    tag: "Fri & Sat · Intimate + Garden Stage",
    title: "Rising Stars Vol. 1",
    spotify: SPOTIFY_PLACEHOLDER, // ← swap for playlist 2
    artists: [
      { name: "Samara Cyn", img: "Assets/Artist Img/Samara Cyn.png" },
      { name: "Mariah the Scientist", img: "Assets/Artist Img/Mariah-the-Scientist.png" },
      { name: "SZA", img: "Assets/Artist Img/SZA.png" },
      { name: "Giveon", img: "Assets/Artist Img/Giveon.png" },
    ],
    tracks: [
      { song: "poster boy", artist: "Samara Cyn" },
      { song: "do u really?", artist: "Samara Cyn" },
      { song: "cross ur mind", artist: "Samara Cyn" },
      { song: "ceilings", artist: "Mariah the Scientist" },
      { song: "all my ghosts", artist: "Mariah the Scientist" },
      { song: "hate to be lame", artist: "Mariah the Scientist" },
      { song: "Late Bloomer", artist: "SZA" },
      { song: "Art Collector", artist: "SZA" },
      { song: "Coffee NYT", artist: "SZA" },
      { song: "NEW PHONE (ft. Ktlyn)", artist: "Giveon" },
      { song: "Caveman (ft. Nic D)", artist: "Giveon" },
      { song: "Push", artist: "Giveon" },
    ],
  },
  {
    theme: "pl-blue",
    tag: "Fri & Sat · Intimate + Garden Stage",
    title: "Rising Stars Vol. 2",
    spotify: SPOTIFY_PLACEHOLDER, // ← swap for playlist 3
    artists: [
      { name: "Denial Caesar", img: "Assets/Artist Img/Denial-Caesar.png" },
      { name: "Khamari", img: "Assets/Artist Img/Khamari.png" },
      { name: "Odeal", img: "Assets/Artist Img/Odeal.png" },
      { name: "Brent Faiyaz", img: "Assets/Artist Img/Brent Faiyaz.png" },
    ],
    tracks: [
      { song: "poster boy", artist: "Denial Caesar" },
      { song: "do u really?", artist: "Denial Caesar" },
      { song: "cross ur mind", artist: "Denial Caesar" },
      { song: "Late Bloomer", artist: "Khamari" },
      { song: "Art Collector", artist: "Khamari" },
      { song: "Coffee NYT", artist: "Khamari" },
      { song: "ceilings", artist: "Odeal" },
      { song: "all my ghosts", artist: "Odeal" },
      { song: "hate to be lame", artist: "Odeal" },
      { song: "Rolling Stone", artist: "Brent Faiyaz" },
      { song: "Crew", artist: "Brent Faiyaz" },
      { song: "Push", artist: "Brent Faiyaz" },
    ],
  },
];

const VISIBLE_TRACKS = 5; // songs shown before "Show all"
const MAX_AVATARS = 4; // avatars shown before "+N"

const SPOTIFY_ICON = `
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34a.75.75 0 0 1-1.03.25c-2.82-1.73-6.36-2.12-10.54-1.16a.75.75 0 1 1-.33-1.46c4.57-1.05 8.5-.6 11.65 1.34.35.21.46.68.25 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.23-1.99-8.15-2.57-11.97-1.41a.94.94 0 0 1-.55-1.8c4.36-1.32 9.78-.68 13.5 1.6.44.27.58.85.31 1.3zm.13-3.4C15.24 8.4 8.82 8.19 5.16 9.3a1.13 1.13 0 1 1-.65-2.16c4.2-1.27 11.28-1.03 15.72 1.6a1.13 1.13 0 0 1-1.1 1.94z"/>
  </svg>`;

const CHEVRON = `
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>`;

// ---------- Build cards ----------
function trackItem(t) {
  return `<li><div class="pl-song">${t.song}<small>${t.artist}</small></div></li>`;
}

function buildCard(p, index) {
  const shown = p.artists.slice(0, MAX_AVATARS);
  const extra = p.artists.length - shown.length;
  const avatars =
    shown
      .map(
        (a) =>
          `<img class="pl-avatar" src="${a.img}" alt="${a.name}" loading="lazy" onerror="this.style.visibility='hidden'" />`,
      )
      .join("") +
    (extra > 0 ? `<div class="pl-avatar pl-avatar-more">+${extra}</div>` : "");

  const first = p.tracks.slice(0, VISIBLE_TRACKS).map(trackItem).join("");
  const rest = p.tracks.slice(VISIBLE_TRACKS).map(trackItem).join("");
  const hasMore = p.tracks.length > VISIBLE_TRACKS;
  const moreId = `plMore${index}`;

  return `
    <article class="pl-card ${p.theme} reveal">
      <div class="pl-vinyl"></div>
      <div class="pl-cover">${avatars}</div>
      <div class="pl-tag">${p.tag}</div>
      <h3 class="pl-title">${p.title}</h3>
      <p class="pl-artists">${p.artists.map((a) => a.name).join(", ")}</p>
      <p class="pl-count">${p.tracks.length} songs</p>

      <div class="pl-tracks-wrap">
        <ul class="pl-tracks">${first}</ul>
        ${
          hasMore
            ? `<div class="pl-more" id="${moreId}">
                 <div class="pl-more-inner"><ul class="pl-tracks">${rest}</ul></div>
               </div>`
            : ""
        }
      </div>

      ${
        hasMore
          ? `<button class="pl-toggle" aria-expanded="false" aria-controls="${moreId}" data-total="${p.tracks.length}">
               <span>Show all ${p.tracks.length}</span>${CHEVRON}
             </button>`
          : `<div style="height:22px"></div>`
      }

      <a class="pl-btn" href="${p.spotify}" target="_blank" rel="noopener noreferrer">
        ${SPOTIFY_ICON} Open on Spotify
      </a>
    </article>`;
}

const grid = document.getElementById("plGrid");
grid.innerHTML = playlists.map(buildCard).join("");

// ---------- Expand / collapse tracklist ----------
grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".pl-toggle");
  if (!btn) return;
  const more = document.getElementById(btn.getAttribute("aria-controls"));
  const open = more.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
  btn.firstElementChild.textContent = open ? "Show less" : `Show all ${btn.dataset.total}`;
});

// ---------- Ticker ----------
const names = [...new Set(playlists.flatMap((p) => p.artists.map((a) => a.name)))];
const tickerItems = names
  .map((n) => `<span class="ticker-item">${n} <span class="ticker-star">★</span></span>`)
  .join("");
document.getElementById("tickerTrack").innerHTML = tickerItems + tickerItems; // doubled for the seamless loop

// ---------- Scroll reveal (staggered) ----------
const obs = new IntersectionObserver(
  (entries) => {
    let i = 0;
    entries.forEach((e) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i++ * 120);
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((r) => obs.observe(r));

// ---------- Hero reveal ----------
window.addEventListener("load", () => {
  document
    .querySelectorAll(".hero-reveal")
    .forEach((el, i) => setTimeout(() => el.classList.add("hero-visible"), 150 + i * 120));
});

// ---------- Fine-pointer only: custom cursor + card tilt ----------
if (window.matchMedia("(any-pointer: fine)").matches) {
  const cursor = document.getElementById("cursor");
  const ring = document.getElementById("ring");
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  (function animCursor() {
    cursor.style.transform = `translate(${mx - 9}px, ${my - 9}px)`;
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
    requestAnimationFrame(animCursor);
  })();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    document.querySelectorAll(".pl-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${x * 6}deg`);
        card.style.setProperty("--rx", `${-y * 6}deg`);
      });
      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }
}
// ---------- Custom cursor (fine pointers only) ----------
if (window.matchMedia("(any-pointer: fine)").matches) {
  const cursor = document.getElementById("cursor");
  const ring = document.getElementById("ring");
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  (function animCursor() {
    cursor.style.transform = `translate(${mx - 9}px, ${my - 9}px)`;
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
    requestAnimationFrame(animCursor);
  })();
}
