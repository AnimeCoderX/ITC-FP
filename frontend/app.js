const MOVIES = [
  {
    id: "starfall",
    title: "Starfall",
    genre: "Sci-Fi",
    duration: "128 min",
    price: 800,
    rating: "8.8",
    format: "IMAX 3D",
    image: "assets/starfall.jpg",
    tagline: "Beyond the outer rim, humanity's last ark discovers a signal from home.",
    synopsis:
      "Commander Aria Vance leads the starship Horizon through an uncharted nebula where time fractures near a ringed exoplanet.",
    showtimes: [
      { id: 1, screen: "Screen 1 · IMAX", time: "14:00", booked: ["A3", "A4", "B5", "C4", "C5"] },
      { id: 2, screen: "Screen 1 · IMAX", time: "19:00", booked: ["B3", "B4", "C3", "D4", "D5", "E2"] }
    ]
  },
  {
    id: "desert-heist",
    title: "Desert Heist",
    genre: "Action",
    duration: "115 min",
    price: 700,
    rating: "8.4",
    format: "Dolby Atmos",
    image: "assets/desert-heist.jpg",
    tagline: "One armored convoy. Zero margin for error across 400 miles of scorching dunes.",
    synopsis:
      "An elite extraction crew races against rival syndicates and a relentless sandstorm to intercept a rogue vault in motion.",
    showtimes: [
      { id: 3, screen: "Screen 2 · Dolby Atmos", time: "16:00", booked: ["A1", "A2", "C6", "D3"] },
      { id: 6, screen: "Screen 2 · Dolby Atmos", time: "22:00", booked: ["B2", "C4", "C5"] }
    ]
  },
  {
    id: "monsoon-love",
    title: "Monsoon Love",
    genre: "Romance",
    duration: "104 min",
    price: 600,
    rating: "8.5",
    format: "4K Laser",
    image: "assets/monsoon-love.jpg",
    tagline: "Two strangers, one rain-soaked evening, and a melody neither can forget.",
    synopsis:
      "When a street photographer and a visiting cellist take shelter during the season's heaviest downpour, one night changes everything.",
    showtimes: [
      { id: 4, screen: "Screen 3 · Gold Lounge", time: "18:00", booked: ["B4", "B5", "D6", "D7"] }
    ]
  },
  {
    id: "night-shift",
    title: "Night Shift",
    genre: "Thriller",
    duration: "98 min",
    price: 650,
    rating: "8.6",
    format: "Dolby Atmos",
    image: "assets/night-shift.jpg",
    tagline: "Every call after midnight hides a clue the city wants buried.",
    synopsis:
      "A veteran dispatch officer pieces together a string of coded distress calls before sunrise exposes a conspiracy at the precinct.",
    showtimes: [
      { id: 5, screen: "Screen 2 · Dolby Atmos", time: "21:00", booked: ["A5", "B6", "C2", "C3", "E4"] }
    ]
  }
];

const COMING_SOON = [
  {
    title: "Echoes of Orbit",
    genre: "Sci-Fi · Jan 2027",
    image: "assets/starfall.jpg",
    note: "IMAX Exclusive"
  },
  {
    title: "Crimson Canyon",
    genre: "Action · Feb 2027",
    image: "assets/desert-heist.jpg",
    note: "Dolby Atmos"
  },
  {
    title: "Midnight Cafe",
    genre: "Drama · Feb 2027",
    image: "assets/monsoon-love.jpg",
    note: "4K Laser"
  },
  {
    title: "Signal Zero",
    genre: "Mystery · Mar 2027",
    image: "assets/night-shift.jpg",
    note: "Premiere Night"
  }
];

const ROWS = ["A", "B", "C", "D", "E"];
const SEATS_PER_ROW = 8;

function getMovieById(id) {
  return MOVIES.find((m) => m.id === id) || MOVIES[0];
}

function initHomePage() {
  const heroCarouselEl = document.getElementById("heroCarousel");
  const movieGridEl = document.getElementById("movieGrid");
  if (!heroCarouselEl || !movieGridEl) return;

  const thumbButtons = document.querySelectorAll(".slider-thumb-pill");
  const carousel = bootstrap.Carousel.getOrCreateInstance(heroCarouselEl, {
    interval: 5000,
    ride: "carousel"
  });

  thumbButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => carousel.to(idx));
  });

  heroCarouselEl.addEventListener("slid.bs.carousel", (event) => {
    thumbButtons.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === event.to);
    });
  });

  const spotlightEl = document.getElementById("spotlightTrack");
  if (spotlightEl) {
    spotlightEl.innerHTML = COMING_SOON.map(
      (item) => `
      <div class="spotlight-card">
        <img src="${item.image}" alt="${item.title}">
        <div class="small text-uppercase fw-semibold" style="color: var(--accent-amber); letter-spacing: 0.06em;">${item.note}</div>
        <h6 class="font-display fs-5 text-uppercase text-white mt-1 mb-0">${item.title}</h6>
        <div class="small text-secondary">${item.genre}</div>
      </div>
    `
    ).join("");
  }

  let currentGenre = "All";
  let currentSearch = "";

  function renderMovies() {
    const filtered = MOVIES.filter((m) => {
      const genreMatch = currentGenre === "All" || m.genre === currentGenre;
      const q = currentSearch.trim().toLowerCase();
      const textMatch = !q || m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
      return genreMatch && textMatch;
    });

    if (filtered.length === 0) {
      movieGridEl.innerHTML = `
        <div class="col-12">
          <div class="panel-card text-center py-5">
            <h5 class="mb-2">No matching movies found</h5>
            <p class="text-secondary mb-0">Try clearing the search box or choosing another genre filter.</p>
          </div>
        </div>`;
      return;
    }

    movieGridEl.innerHTML = filtered
      .map(
        (m) => `
      <div class="col-md-6 col-lg-3">
        <div class="movie-card h-100 d-flex flex-column">
          <div class="movie-poster-wrap">
            <img src="${m.image}" alt="${m.title}">
          </div>
          <div class="movie-card-body d-flex flex-column flex-grow-1">
            <div class="movie-card-top">
              <h5 class="movie-card-title">${m.title}</h5>
              <span class="movie-rating-inline">&#9733; ${m.rating}</span>
            </div>
            <div class="movie-card-meta">${m.genre} &middot; ${m.duration} &middot; ${m.format}</div>
            <p class="small text-secondary mb-3 flex-grow-1">${m.tagline}</p>
            <div class="movie-card-footer">
              <span class="movie-price">Rs ${m.price}</span>
              <div class="d-flex gap-2">
                <button type="button" class="btn btn-cinema-outline btn-sm px-2 py-1" data-preview="${m.id}">Info</button>
                <a href="showtimes.html?movie=${m.id}" class="btn btn-cinema-primary btn-sm px-3 py-1">Tickets</a>
              </div>
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");

    movieGridEl.querySelectorAll("[data-preview]").forEach((btn) => {
      btn.addEventListener("click", () => openMovieDetails(btn.getAttribute("data-preview")));
    });
  }

  document.querySelectorAll(".filter-tab[data-genre]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab[data-genre]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentGenre = btn.getAttribute("data-genre");
      renderMovies();
    });
  });

  const searchInput = document.getElementById("movieSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderMovies();
    });
  }

  document.querySelectorAll("[data-hero-details]").forEach((btn) => {
    btn.addEventListener("click", () => openMovieDetails(btn.getAttribute("data-hero-details")));
  });

  renderMovies();
}

function openMovieDetails(movieId) {
  const modalEl = document.getElementById("movieDetailModal");
  if (!modalEl) return;
  const movie = getMovieById(movieId);

  document.getElementById("detailImage").src = movie.image;
  document.getElementById("detailTitle").textContent = movie.title;
  document.getElementById("detailMeta").textContent = `${movie.genre} · ${movie.duration} · ${movie.format} · ★ ${movie.rating}`;
  document.getElementById("detailSynopsis").textContent = movie.synopsis;
  document.getElementById("detailPrice").textContent = `Rs ${movie.price} / ticket`;
  document.getElementById("detailBookLink").href = `showtimes.html?movie=${movie.id}`;

  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function initShowtimesPage() {
  const container = document.getElementById("showtimesList");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  let activeMovie = params.get("movie") || "all";
  let activeDay = "Today";

  const movieSelect = document.getElementById("filterMovie");
  if (movieSelect) {
    movieSelect.value = activeMovie;
    movieSelect.addEventListener("change", (e) => {
      activeMovie = e.target.value;
      renderShowtimes();
    });
  }

  document.querySelectorAll(".filter-tab[data-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab[data-day]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeDay = btn.getAttribute("data-day");
      renderShowtimes();
    });
  });

  function renderShowtimes() {
    const list = activeMovie === "all" ? MOVIES : MOVIES.filter((m) => m.id === activeMovie);
    container.innerHTML = list
      .map(
        (m) => `
      <div class="showtime-row">
        <div class="row g-4 align-items-center">
          <div class="col-md-3">
            <img src="${m.image}" alt="${m.title}" class="showtime-thumb">
          </div>
          <div class="col-md-5">
            <div class="small text-uppercase fw-semibold mb-1" style="color: var(--accent-amber); letter-spacing: 0.06em;">
              ${m.format} &middot; &#9733; ${m.rating}
            </div>
            <h4 class="font-display fs-3 text-uppercase mb-1">${m.title}</h4>
            <p class="text-secondary small mb-2">${m.genre} &middot; ${m.duration} &middot; ${activeDay}</p>
            <div class="movie-price">Rs ${m.price} <span class="text-secondary fw-normal small">/ seat</span></div>
          </div>
          <div class="col-md-4">
            <div class="small text-secondary mb-2 fw-medium">Select Showtime (${activeDay})</div>
            <div class="d-flex flex-wrap gap-2">
              ${m.showtimes
                .map(
                  (s) => `
                <button type="button" class="time-slot-btn" data-movie="${m.id}" data-show="${s.id}">
                  <span class="time-slot-clock">${s.time}</span>
                  <span class="time-slot-screen">${s.screen}</span>
                </button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");

    container.querySelectorAll(".time-slot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openSeatPicker(btn.getAttribute("data-movie"), Number(btn.getAttribute("data-show")), activeDay);
      });
    });
  }

  renderShowtimes();
}

function openSeatPicker(movieId, showId, dayLabel) {
  const modalEl = document.getElementById("seatPickerModal");
  if (!modalEl) return;

  const movie = getMovieById(movieId);
  const show = movie.showtimes.find((s) => s.id === showId) || movie.showtimes[0];
  const bookedSet = new Set(show.booked);
  const selectedSeats = new Set();

  document.getElementById("seatModalTitle").textContent = `${movie.title} — ${show.time}`;
  document.getElementById("seatModalSub").textContent = `${show.screen} · ${dayLabel} · Rs ${movie.price} per seat`;

  const gridEl = document.getElementById("seatGrid");
  const summaryEl = document.getElementById("seatSelectionSummary");
  const confirmBtn = document.getElementById("confirmSeatsBtn");

  function updateSummary() {
    const seats = Array.from(selectedSeats).sort();
    const total = seats.length * movie.price;
    if (seats.length === 0) {
      summaryEl.innerHTML = `<span class="text-secondary">Tap available seats to select</span>`;
      confirmBtn.disabled = true;
    } else {
      summaryEl.innerHTML = `
        <div><strong>Selected:</strong> <span class="text-warning">${seats.join(", ")}</span></div>
        <div class="fw-bold">Total: Rs ${total.toLocaleString()}</div>`;
      confirmBtn.disabled = false;
    }
  }

  gridEl.innerHTML = ROWS.map((row) => {
    const buttons = Array.from({ length: SEATS_PER_ROW }, (_, idx) => {
      const code = `${row}${idx + 1}`;
      const isBooked = bookedSet.has(code);
      return `<button type="button" class="seat-btn ${isBooked ? "booked" : ""}" data-seat="${code}" ${
        isBooked ? "disabled" : ""
      }>${code}</button>`;
    }).join("");
    return `<div class="seat-row"><span class="seat-row-label">${row}</span>${buttons}</div>`;
  }).join("");

  gridEl.querySelectorAll(".seat-btn:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-seat");
      if (selectedSeats.has(code)) {
        selectedSeats.delete(code);
        btn.classList.remove("selected");
      } else {
        selectedSeats.add(code);
        btn.classList.add("selected");
      }
      updateSummary();
    });
  });

  confirmBtn.onclick = () => {
    const seats = Array.from(selectedSeats).sort();
    const query = new URLSearchParams({
      movie: movie.title,
      tickets: String(seats.length),
      seats: seats.join(","),
      show: `${show.screen} (${show.time})`
    });
    window.location.href = `inquiry.html?${query.toString()}`;
  };

  updateSummary();
  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function initInquiryPage() {
  const form = document.getElementById("inquiryForm");
  if (!form) return;

  const movieSelect = document.getElementById("movie");
  const ticketsInput = document.getElementById("tickets");
  const messageInput = document.getElementById("message");
  const summaryTitle = document.getElementById("summaryMovie");
  const summaryCount = document.getElementById("summaryTickets");
  const summaryTotal = document.getElementById("summaryTotal");
  const alertBox = document.getElementById("inquirySuccess");

  const priceMap = {
    Starfall: 800,
    "Desert Heist": 700,
    "Monsoon Love": 600,
    "Night Shift": 650
  };

  const params = new URLSearchParams(window.location.search);
  if (params.get("movie") && priceMap[params.get("movie")]) {
    movieSelect.value = params.get("movie");
  }
  if (params.get("tickets")) {
    ticketsInput.value = params.get("tickets");
  }
  if (params.get("seats") || params.get("show")) {
    const parts = [];
    if (params.get("show")) parts.push(`Showtime: ${params.get("show")}`);
    if (params.get("seats")) parts.push(`Preferred Seats: ${params.get("seats")}`);
    messageInput.value = parts.join(" | ");
  }

  function updateSummary() {
    const selected = movieSelect.value || "Not selected";
    const count = Math.max(1, Number(ticketsInput.value) || 1);
    const unitPrice = priceMap[selected] || 0;
    summaryTitle.textContent = selected;
    summaryCount.textContent = `${count} ticket${count > 1 ? "s" : ""}`;
    summaryTotal.textContent = unitPrice ? `Rs ${(unitPrice * count).toLocaleString()}` : "Rs 0";
  }

  movieSelect.addEventListener("change", updateSummary);
  ticketsInput.addEventListener("input", updateSummary);
  updateSummary();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const movie = movieSelect.value;
    const count = ticketsInput.value;
    alertBox.innerHTML = `
      <strong>Inquiry Confirmed!</strong> Thank you, ${name}. Your request for <strong>${count} &times; ${movie}</strong>
      has been logged. Our box office desk will reach out shortly.
    `;
    alertBox.classList.remove("d-none");
    form.reset();
    updateSummary();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHomePage();
  initShowtimesPage();
  initInquiryPage();
});
