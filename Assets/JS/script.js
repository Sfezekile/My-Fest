(function () {
  // Get all artist cards
  const artistCards = document.querySelectorAll(".artist-card");

  // Artist configuration - maps artist names to their day/label
  const artistConfig = {
    "The Kid LAROI": {
      day: "Wednesday, Aug 12",
      pillClass: "pill-1",
      combined: true,
      combineWith: "Lil Yachty",
    },
    "Lil Yachty": {
      day: "Wednesday, Aug 12",
      pillClass: "pill-1",
      combined: true,
      combineWith: "The Kid LAROI",
    },
    "Tate McRae": {
      day: "Thursday, Aug 13",
      pillClass: "pill-2",
      combined: true,
      combineWith: "Justin Bieber",
    },
    "Justin Bieber": {
      day: "Thursday, Aug 13",
      pillClass: "pill-2",
      combined: true,
      combineWith: "Tate McRae",
    },
    "Lizzy McAlpine": {
      day: "Friday, Aug 14",
      pillClass: "pill-3",
      combined: true,
      combineWith: "Leah Nobel",
    },
    "Leah Nobel": {
      day: "Friday, Aug 14",
      pillClass: "pill-3",
      combined: true,
      combineWith: "Lizzy McAlpine",
    },
    "Lyn Lapid": {
      day: "Saturday, Aug 15",
      pillClass: "pill-4",
      combined: true,
      combineWith: "Connor Price",
    },
    "Connor Price": {
      day: "Saturday, Aug 15",
      pillClass: "pill-4",
      combined: true,
      combineWith: "Lyn Lapid",
    },
  };

  // Album/meta data for each artist (since it's not in data attributes)
  const artistMeta = {
    "The Kid LAROI": { album: "BEFORE I FORGET" },
    "Lil Yachty": {
      meta: [
        "Single · 2022",
        "Single · 2023",
        "Let's Start Here.",
        "Let's Start Here.",
        "Single · 2025",
        "Single · 2024",
      ],
    },
    "Tate McRae": {
      meta: [
        "THINK LATER",
        "THINK LATER",
        "TOO YOUNG TO BE SAD",
        "THINK LATER",
        "Single · 2024",
      ],
    },
    "Justin Bieber": { album: "SWAG" },
    "Lizzy McAlpine": {
      meta: [
        "five seconds flat",
        "five seconds flat",
        "five seconds flat · feat. FINNEAS",
        "Give Me A Minute",
        "Single · 2020",
      ],
    },
    "Leah Nobel": {
      meta: [
        "Mother Tongue",
        "Mother Tongue",
        "Mother Tongue",
        "Running In Borrowed Shoes",
        "Single · 2021",
      ],
    },
  };

  // Track processed combined artists
  const processedCombined = new Set();

  // Extract setlist from data attribute
  function getSetlist(card) {
    const setlistAttr = card.getAttribute("data-setlist");
    if (!setlistAttr) return [];
    try {
      return JSON.parse(setlistAttr);
    } catch (e) {
      console.error("Invalid setlist JSON:", setlistAttr);
      return [];
    }
  }

  // Get song meta info
  function getSongMeta(artistName, index) {
    const meta = artistMeta[artistName];
    if (!meta) return "Single";

    if (artistName === "The Kid LAROI") {
      return meta.album;
    }
    if (artistName === "Justin Bieber") {
      return meta.album;
    }
    if (Array.isArray(meta.meta)) {
      return meta.meta[index] || "Single";
    }
    return "Single";
  }

  // Build HTML for a single song list
  function buildSongList(artistName, setlist, pillIndex) {
    const songs = setlist
      .slice(0, 4)
      .map((song, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const meta = getSongMeta(artistName, idx);

        return `
        <li class="song-item">
          <span class="song-num">${num}</span>
          <div class="song-play play-${pillIndex}">▶</div>
          <div class="song-info">
            <div class="song-title">${song}</div>
            <div class="song-meta">${meta}</div>
          </div>
          <span class="song-duration">--:--</span>
        </li>
      `;
      })
      .join("");

    return `<ul class="song-list">${songs}</ul>`;
  }

  // Build an artist block
  function buildArtistBlock(artistName, setlist, config, pillIndex) {
    const displayName =
      config.combined && config.combineWith
        ? `${artistName} + ${config.combineWith}`
        : artistName;

    return `
      <div class="songs-artist-block ">
        <div class="songs-artist-name">
          ${displayName}
          <span class="songs-artist-pill ${config.pillClass}">${config.day}</span>
        </div>
        ${buildSongList(artistName, setlist, pillIndex)}
      </div>
    `;
  }

  // Build combined block (two artists in one)
  function buildCombinedBlock(
    artist1,
    artist2,
    config,
    setlist1,
    setlist2,
    pillIndex,
  ) {
    return `
      <div class="songs-artist-block ">
        <div class="songs-artist-name">
          ${artist1} + ${artist2}
          <span class="songs-artist-pill ${config.pillClass}">${config.day}</span>
        </div>
        ${buildSongList(artist1, setlist1, pillIndex)}
        ${buildSongList(artist2, setlist2, pillIndex)}
      </div>
    `;
  }

  // Main render function
  function renderSongsGrid() {
    const grid = document.getElementById("songsGrid");
    if (!grid) return;

    let html = "";
    let pillCounter = 1;

    // First pass: find all artists
    const artists = [];
    artistCards.forEach((card) => {
      const name = card.getAttribute("data-artist");
      const setlist = getSetlist(card);
      if (name && setlist.length) {
        artists.push({ name, setlist, card });
      }
    });

    // Group by day/config
    const wednesdayArtists = artists.filter(
      (a) => a.name === "The Kid LAROI" || a.name === "Lil Yachty",
    );

    const thursdayArtists = artists.filter(
      (a) => a.name === "Tate McRae" || a.name === "Justin Bieber",
    );

    const fridayArtists = artists.filter(
      (a) => a.name === "Leah Nobel" || a.name === "Lizzy McAlpine",
    );

    const saturdayArtists = artists.filter(
      (a) => a.name === "Lyn Lapid" || a.name === "Connor Price",
    );

    // Render wednesday (combined LAROI + Yachty)
    if (wednesdayArtists.length >= 2) {
      const laroi = wednesdayArtists.find((a) => a.name === "The Kid LAROI");
      const yachty = wednesdayArtists.find((a) => a.name === "Lil Yachty");
      if (laroi && yachty) {
        html += buildCombinedBlock(
          "The Kid LAROI",
          "Lil Yachty",
          { day: "Wednesday, Aug 12", pillClass: "pill-1" },
          laroi.setlist,
          yachty.setlist,
          1,
        );
      }
    }

    // Render thursday (combined Tate + Justin) - check if they exist
    if (thursdayArtists.length >= 2) {
      const tate = thursdayArtists.find((a) => a.name === "Tate McRae");
      const justin = thursdayArtists.find((a) => a.name === "Justin Bieber");
      if (tate && justin) {
        html += buildCombinedBlock(
          "Tate McRae",
          "Justin Bieber",
          { day: "Thursday, Aug 13", pillClass: "pill-2" },
          tate.setlist,
          justin.setlist,
          2,
        );
      }
    }

    // Render Saturday (combined Tate + Justin) - check if they exist
    if (fridayArtists.length >= 2) {
      const leah = fridayArtists.find((a) => a.name === "Leah Nobel");
      const lizzy = fridayArtists.find((a) => a.name === "Lizzy McAlpine");
      if (leah && lizzy) {
        html += buildCombinedBlock(
          "Leah Nobel",
          "Lizzy McAlpine",
          { day: "Friday, Aug 14", pillClass: "pill-3" },
          leah.setlist,
          lizzy.setlist,
          3,
        );
      }
    }

    // Render Saturday (combined Tate + Justin) - check if they exist
    if (saturdayArtists.length >= 2) {
      const lyn = saturdayArtists.find((a) => a.name === "Lyn Lapid");
      const connor = saturdayArtists.find((a) => a.name === "Connor Price");
      if (lyn && connor) {
        html += buildCombinedBlock(
          "Lyn Lapid",
          "Connor Price",
          { day: "Saturday, Aug 15", pillClass: "pill-4" },
          lyn.setlist,
          connor.setlist,
          4,
        );
      }
    }

    grid.innerHTML = html;
  }

  // Run when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSongsGrid);
  } else {
    renderSongsGrid();
  }
})();
