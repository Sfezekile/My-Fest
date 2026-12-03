// Custom cursor, Only run cursor animation on non-touch devices
if (window.matchMedia("(any-pointer: fine)").matches) {
  const cursor = document.getElementById("cursor");
  const ring = document.getElementById("ring");
  let mx = 0, 
    my = 0, 
    rx = 0, 
    ry = 0;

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

// Loader Logo
window.addEventListener("load", () => {
  const names = document.querySelectorAll(".name"); // ✅ grabs ALL three videos
  const intro  = document.querySelector(".intro-loader");

  // 1. Fade in whichever video is visible
  setTimeout(() => {
    names.forEach(el => {
      el.style.opacity   = "1";
      el.style.transform = "translateY(0)";
    });
  }, 300);

  // 2. Slide loader away
  setTimeout(() => {
    intro.style.top = "-120%";

    intro.addEventListener("transitionend", () => {
      document
        .querySelectorAll(".hero-reveal")
        .forEach((el, i) => {
          setTimeout(() => el.classList.add("hero-visible"), i * 120);
        });
    }, { once: true });
  }, 2400);
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 80);
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
reveals.forEach((r) => obs.observe(r));
window.revealObserver = obs;

// Countdown to Aug 15, 2025
function tick() {
  const target = new Date("2027-02-12T18:00:00").getTime();
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    document.getElementById("cd-days").textContent = "00";
    document.getElementById("cd-hours").textContent = "00";
    document.getElementById("cd-mins").textContent = "00";
    document.getElementById("cd-secs").textContent = "00";
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
}
tick();
setInterval(tick, 1000);

// nav section
const sections = document.querySelectorAll("#home, #lineup, #songs, #info");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Remove active from all links
      navLinks.forEach((link) => link.classList.remove("active"));
      // Add active to the matching link
      const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}, { threshold: 0.4 }); // 0.4 = 40% of section must be visible to trigger

sections.forEach((section) => sectionObserver.observe(section));

// ==========  MODAL LOGIC (Artist Card Click => show details + setlist) ==========
const modal = document.getElementById("dynamicSetlistModal");
const modalArtistName = document.getElementById("modalArtistName");
// const modalSlot = document.getElementById("modalSlot");
const modalGenre = document.getElementById("modalGenre");
const modalPerformanceSlot = document.getElementById("modalPerformanceSlot");
// const modalBio = document.getElementById("modalBio");
const modalSetlistList = document.getElementById("modalSetlistList");
const closeBtn = document.getElementById("modalCloseBtn");

// Function to open modal with dynamic artist data
function openArtistModal(artistCard) {
  // Extract data attributes
  const artist = artistCard.getAttribute("data-artist") || "Artist";
  const slot = artistCard.getAttribute("data-slot") || "Main Stage";
  const genre = artistCard.getAttribute("data-genre") || "Alternative";
  const imgSrc = artistCard.getAttribute("data-img") || "";
  const color = artistCard.getAttribute("data-color") || "#1B1F3A"; // ← ADD
  const offColor = artistCard.getAttribute("data-offColor") || "#ff573314"; // ← ADD
  let setlistRaw = artistCard.getAttribute("data-setlist");
  let setlistArray = [];
  if (setlistRaw) {
    try {
      setlistArray = JSON.parse(setlistRaw);
    } catch (e) {
      setlistArray = setlistRaw.split(",").map((s) => s.trim());
    }
  } else {
    setlistArray = ["Song One", "Song Two", "Song Three"];
  }

  // Update modal content
  modalArtistName.textContent = artist;
  // modalSlot.textContent = slot;
  modalGenre.textContent = genre;
  modalPerformanceSlot.textContent = slot;
  //   modalBio.textContent = bio;

  document.getElementById("modalArtistImg").src = imgSrc; // ← ADD
  document.getElementById("modalArtistImg").alt = artist;

  // Render setlist tracks
  modalSetlistList.innerHTML = "";
  setlistArray.forEach((track) => {
    const li = document.createElement("li");
    li.textContent = track;
    modalSetlistList.appendChild(li);
  });

  modal.style.setProperty("--artist-color", color); // ← ADD — injects the color
  modal.style.setProperty("--off-color", offColor);
  modal.style.setProperty("--artist-img", `url(${imgSrc})`); 

  // Show modal with active class
  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

// Close modal function
function closeModal() {
  modal.classList.remove("active");
  document.body.classList.remove("modal-open");
}

// Attach click event to each artist card
const artistCards = document.querySelectorAll(".artist-card");
artistCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    e.stopPropagation();
    openArtistModal(card);
  });
});

// Close modal on close button click
if (closeBtn) {
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeModal();
  });
}

// Close modal when clicking outside modal content (on backdrop overlay)
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// optional: click outside to close
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});
