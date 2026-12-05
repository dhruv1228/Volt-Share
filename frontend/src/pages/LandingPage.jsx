
import React, { useState } from "react";

const API_BASE_URL = "http://localhost:5000/api";

function Brand({ footer = false }) {
  return (
    <a
      href="#home"
      aria-label="Volt Share home"
      className={`flex items-center gap-2 text-2xl font-bold tracking-tight text-gray-900 ${
        footer ? "text-xl" : ""
      }`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-2xl text-white">
        ϟ
      </span>
      <span>
        Volt<span className="text-green-600"> Share</span>
      </span>
    </a>
  );
}

function Header({ activeLink, setActiveLink, onProfileClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["Find Chargers", "#find"],
    ["Publish Charger", "/publish-charger"],
    ["My Activity", "#activity"],
    ["Login", "/login"],
  ];

  const handleNavClick = (label) => {
    setActiveLink(label);
    setMenuOpen(false);
  };

  return (
    <header className="relative z-20 flex min-h-[85px] items-center justify-between border-b border-gray-100 bg-white px-5 sm:px-10 lg:px-16">
      <Brand />

      <button
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-xl text-gray-700 md:hidden"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav
        className={`${
          menuOpen ? "flex" : "hidden"
        } absolute left-0 top-full w-full flex-col gap-2 border-b border-gray-100 bg-white p-5 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:p-0 md:shadow-none`}
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={() => handleNavClick(label)}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              activeLink === label
                ? "bg-green-50 text-green-600"
                : "text-gray-600 hover:text-green-600"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      <button
        className="hidden h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-green-50 hover:text-green-600 sm:flex"
        type="button"
        aria-label="Profile"
        onClick={onProfileClick}
      >
        <svg
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </svg>
      </button>
    </header>
  );
}

function Hero({ onMessage }) {
  const [location, setLocation] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();

    const value = location.trim();

    if (!value) {
      onMessage("Please enter a location to find nearby chargers.");
      return;
    }

    // fetch(`${API_BASE_URL}/chargers?location=${encodeURIComponent(value)}`)

    onMessage(
      `Ready to find charging stations near ${value}. Connect the backend to load live results.`
    );
  };

  return (
    <section
      className="relative grid min-h-[600px] items-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50 px-5 py-16 sm:px-10 lg:min-h-[650px] lg:grid-cols-2 lg:px-16"
      id="home"
    >
      <div className="relative z-10 max-w-xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-100 bg-white px-4 py-2 text-sm font-medium text-green-700 shadow-sm">
          <span>♧</span>
          Go Green · Drive Smart
        </div>

        <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Find &amp; Share
          <br />
          <span className="text-green-600">EV Charging</span>
          <br />
          Stations
        </h1>

        <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
          Locate nearby chargers, book them easily, or publish your own charging
          station.
        </p>

        <form
          className="mt-8 flex max-w-xl flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-lg sm:flex-row"
          onSubmit={handleSearch}
        >
          <label className="flex min-h-14 flex-1 items-center gap-3 px-3">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="shrink-0 text-green-600"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>

            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Enter your location..."
              aria-label="Enter your location"
              className="w-full border-0 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
            />
          </label>

          <button
            className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 font-semibold text-white transition hover:bg-green-700"
            type="submit"
          >
            <span>⌕</span>
            Find Chargers
          </button>
        </form>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href="/publish-charger"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 font-semibold text-white shadow-sm transition hover:bg-green-700"
          >
            <span>ϟ</span>
            Publish Charger
          </a>

          <a
            href="#activity"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 font-semibold text-gray-700 transition hover:border-green-300 hover:text-green-600"
          >
            <span>▦</span>
            My Activity
          </a>
        </div>
      </div>

      <div className="relative mt-12 flex min-h-[300px] items-center justify-center lg:mt-0 lg:min-h-[500px]">
        <div className="absolute h-72 w-72 rounded-full bg-green-200/40 blur-3xl sm:h-96 sm:w-96" />

        <img
          src="/assets/ev-hero-scene.webp"
          alt="White electric car charging at a public charging station in a green city"
          className="relative z-10 h-full max-h-[520px] w-full rounded-3xl object-contain"
        />
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    ["pin", "●", <>Real-Time<br />Availability</>],
    ["shield", "✓", <>Trusted &amp; Secure</>],
    ["plug", "▣", <>Filter by Connector<br />&amp; Charging Power</>],
    ["leaf", "♧", <>Eco-Friendly<br />Future</>],
  ];

  return (
    <section
      className="grid grid-cols-2 gap-6 border-b border-gray-100 bg-white px-5 py-10 sm:px-10 lg:grid-cols-4 lg:px-16"
      aria-label="Platform benefits"
    >
      {benefits.map(([kind, icon, label]) => (
        <div
          className="flex items-center justify-center gap-4 text-sm font-medium text-gray-700"
          key={kind}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xl text-green-600">
            {icon}
          </span>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}

function ExploreSection() {
  const cards = [
    [
      "⌖",
      "Find a charger",
      "Search for charging spots around your destination.",
      "find",
    ],
    [
      "ϟ",
      "Share your charger",
      "Help other drivers by publishing your charging point.",
      "publish",
    ],
    [
      "▦",
      "Track your activity",
      "Keep your charging and booking activity in one place.",
      "activity",
    ],
  ];

  return (
    <section
      className="bg-gray-50 px-5 py-20 text-center sm:px-10 lg:px-16"
      id="explore"
    >
      <span className="text-xs font-bold tracking-[0.2em] text-green-600">
        CHARGE WITH CONFIDENCE
      </span>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Power your journey, together.
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-500">
        Discover convenient charging nearby or make your own charger available
        to the EV community.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 text-left md:grid-cols-3">
        {cards.map(([icon, title, description, id]) => (
          <article
            className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            id={id === "find" ? undefined : id}
            key={id}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
              {icon}
            </span>

            <h3 className="mt-6 text-xl font-bold text-gray-900">
              {title}
            </h3>

            <p className="mt-3 leading-7 text-gray-500">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [activeLink, setActiveLink] = useState("Home");
  const [feedback, setFeedback] = useState("");

  const handleProfileClick = () => {
    setFeedback(
      "Profile and sign-in features can be connected when the backend is ready."
    );

    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header
        activeLink={activeLink}
        setActiveLink={setActiveLink}
        onProfileClick={handleProfileClick}
      />

      <main>
        <div className="bg-white">
          <Hero onMessage={setFeedback} />

          <p
            className="mx-auto max-w-5xl px-5 py-3 text-center text-sm text-green-700"
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
        </div>

        <Benefits />
        <ExploreSection />
      </main>

      <footer className="flex flex-col items-center justify-between gap-5 border-t border-gray-100 bg-white px-5 py-8 sm:flex-row sm:px-10 lg:px-16">
        <Brand footer />

        <p className="text-center text-sm text-gray-500">
          Find. Charge. Share. A greener way to move.
        </p>
      </footer>
    </div>
  );
}
