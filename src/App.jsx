import { useState, useEffect } from "react";
import "./App.css";

import heroImage from "./assets/photo_2026-08-14_18-09-21.jpg";
import player1 from "./assets/photo_2026-08-14_18-12-21.jpg";
import player2 from "./assets/photo_2026-08-14_18-13-51.jpg";
import player3 from "./assets/photo_2026-08-14_18-15-37.jpg";
import player4 from "./assets/photo_2026-08-14_18-17-19.jpg";
import player5 from "./assets/photo_2026-08-14_18-19-40.jpg";
import player6 from "./assets/photo_2026-08-14_18-20-36.jpg";

import gallery1 from "./assets/photo_2026-08-14_19-06-23.jpg";
import gallery2 from "./assets/photo_2026-08-14_19-07-30.jpg";
import gallery3 from "./assets/photo_2026-08-14_19-08-18.jpg";
import gallery4 from "./assets/photo_2026-08-14_19-09-10.jpg";

function App() {
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [joined, setJoined] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [message, setMessage] = useState("");

  // ================= API STATES =================

  const [matches, setMatches] = useState([]);
  const [loadingMatches, setLoadingMatches] = useState(true);
  const [matchesError, setMatchesError] = useState("");

  // ================= GET MATCHES FROM API =================

  useEffect(() => {
    const getMatches = async () => {
      try {
        setLoadingMatches(true);
        setMatchesError("");

        const today = new Date().toISOString().split("T")[0];

        const response = await fetch(
          `https://v3.football.api-sports.io/fixtures?date=${today}`,
          {
            headers: {
              "x-apisports-key":
                import.meta.env.VITE_FOOTBALL_API_KEY,
            },
          }
        );

        const data = await response.json();

        console.log("Football API:", data);

        if (data.errors && Object.keys(data.errors).length > 0) {
          console.log("API Error:", data.errors);
          setMatchesError("Unable to load matches right now.");
          return;
        }

        setMatches(data.response || []);
      } catch (error) {
        console.log("Fetch Error:", error);
        setMatchesError("Unable to connect to football API.");
      } finally {
        setLoadingMatches(false);
      }
    };

    getMatches();
  }, []);

  // ================= PLAYERS =================

  const players = [
    {
      id: 1,
      name: "Alexia Putellas",
      country: "Spain",
      image: player1,
    },
    {
      id: 2,
      name: "Aitana Bonmati",
      country: "Spain",
      image: player2,
    },
    {
      id: 3,
      name: "Sam Kerr",
      country: "Australia",
      image: player3,
    },
    {
      id: 4,
      name: "Lauren James",
      country: "England",
      image: player4,
    },
    {
      id: 5,
      name: "Marta",
      country: "Brazil",
      image: player5,
    },
    {
      id: 6,
      name: "Sophia Smith",
      country: "USA",
      image: player6,
    },
  ];

  const filteredPlayers = players.filter(
    (player) =>
      player.name.toLowerCase().includes(search.toLowerCase()) ||
      player.country.toLowerCase().includes(search.toLowerCase())
  );

  // ================= FAVORITES =================

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  // ================= MESSAGE =================

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  // ================= JOIN =================

  const handleJoin = (e) => {
    e.preventDefault();

    if (!userName.trim() || !userEmail.trim()) {
      showMessage("Please fill in all fields ⚽️");
      return;
    }

    setJoined(true);
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="logo">
          ⚽ Football<span>Girls</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#players">Players</a>
          <a href="#matches">Matches</a>
          <a href="#gallery">Gallery</a>
          <a href="#news">News</a>
        </nav>

        <button
          className="join-btn"
          onClick={() => setShowJoinForm(true)}
        >
          Join Us
        </button>
      </header>

      {/* ================= HERO ================= */}

      <section className="hero-section" id="home">
        <div className="hero-content">

          <p className="small-title">
            WELCOME TO THE COMMUNITY ⚽
          </p>

          <h1>
            Her Game.
            <br />
            <span>Her Power.</span>
          </h1>

          <p className="hero-text">
            A football community created for girls who love football.
            Discover amazing players, upcoming matches, tournaments,
            stories and unforgettable football moments.
          </p>

          <div className="hero-buttons">

            <button
              className="main-btn"
              onClick={() =>
                document
                  .getElementById("players")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Players →
            </button>

            <button
              className="outline-btn"
              onClick={() =>
                document
                  .getElementById("matches")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              View Matches
            </button>

          </div>
        </div>

        <div className="hero-image">

          <img
            src={heroImage}
            alt="Women's football"
          />

          <div className="floating-card">
            <strong>10K+</strong>
            <span>Football Girls Community</span>
          </div>

        </div>
      </section>

      {/* ================= STATS ================= */}

      <section className="stats">

        <div>
          <strong>10K+</strong>
          <span>Fans</span>
        </div>

        <div>
          <strong>30+</strong>
          <span>Countries</span>
        </div>

        <div>
          <strong>500+</strong>
          <span>Matches</span>
        </div>

        <div>
          <strong>100+</strong>
          <span>Stories</span>
        </div>

      </section>

      {/* ================= PLAYERS ================= */}

      <section className="players-section" id="players">

        <div className="section-heading">

          <div>
            <p>MEET THE STARS</p>

            <h2>
              Women Who <span>Inspire</span>
            </h2>
          </div>

          <div className="search-box">

            <input
              type="text"
              placeholder="Search player..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>

        <div className="players-grid">

          {filteredPlayers.length > 0 ? (

            filteredPlayers.map((player) => (

              <div
                className="player-card"
                key={player.id}
              >

                <div className="player-image">

                  <img
                    src={player.image}
                    alt={player.name}
                  />

                  <button
                    className={`heart ${
                      favorites.includes(player.id)
                        ? "favorite"
                        : ""
                    }`}
                    onClick={() =>
                      toggleFavorite(player.id)
                    }
                  >
                    {favorites.includes(player.id)
                      ? "♥"
                      : "♡"}
                  </button>

                </div>

                <div className="player-info">

                  <p>{player.country}</p>

                  <h3>{player.name}</h3>

                  <button
                    onClick={() =>
                      showMessage(
                        `${player.name}'s profile selected ⚽️`
                      )
                    }
                  >
                    View Profile →
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="no-results">

              <h3>No players found 😔</h3>

              <p>
                Try another name or country.
              </p>

            </div>

          )}

        </div>

      </section>

      {/* ================= CATEGORIES ================= */}

      <section className="categories">

        <div className="category">
          <div className="category-icon">⚽</div>

          <h3>Players</h3>

          <p>
            Discover inspiring women football players
            from around the world.
          </p>
        </div>

        <div className="category">
          <div className="category-icon">🏆</div>

          <h3>Tournaments</h3>

          <p>
            Follow the biggest women's football
            tournaments.
          </p>
        </div>

        <div className="category">
          <div className="category-icon">🔥</div>

          <h3>Match Day</h3>

          <p>
            Never miss an exciting upcoming football
            match.
          </p>
        </div>

        <div className="category">
          <div className="category-icon">💗</div>

          <h3>Fan Zone</h3>

          <p>
            Connect with girls who share your passion
            for football.
          </p>
        </div>

      </section>

      {/* ================= MATCHES ================= */}

      <section
        className="matches-section"
        id="matches"
      >

        <div className="section-heading">

          <div>

            <p>FOOTBALL API</p>

            <h2>
              Today's <span>Matches</span>
            </h2>

          </div>

          <button
            className="view-btn"
            onClick={() =>
              window.location.reload()
            }
          >
            Refresh Matches ↻
          </button>

        </div>

        <div className="matches-container">

          {/* LOADING */}

          {loadingMatches && (

            <div className="no-results">

              <h3>
                Loading matches... ⚽
              </h3>

              <p>
                Getting today's football matches.
              </p>

            </div>

          )}

          {/* ERROR */}

          {!loadingMatches && matchesError && (

            <div className="no-results">

              <h3>
                Unable to load matches 😔
              </h3>

              <p>
                {matchesError}
              </p>

            </div>

          )}

          {/* NO MATCHES */}

          {!loadingMatches &&
            !matchesError &&
            matches.length === 0 && (

              <div className="no-results">

                <h3>
                  No matches today ⚽
                </h3>

                <p>
                  There are no available matches
                  for today.
                </p>

              </div>

            )}

          {/* API MATCHES */}

          {!loadingMatches &&
            !matchesError &&
            matches.map((match) => {

              const matchDate =
                new Date(match.fixture.date);

              const day =
                matchDate.getDate();

              const month =
                matchDate
                  .toLocaleString("en-US", {
                    month: "short",
                  })
                  .toUpperCase();

              const time =
                matchDate.toLocaleTimeString(
                  "en-US",
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                );

              return (

                <div
                  className="match-card"
                  key={match.fixture.id}
                >

                  <div className="match-date">

                    <strong>
                      {day}
                    </strong>

                    <span>
                      {month}
                    </span>

                  </div>

                  <div className="team">

                    <div className="team-logo">

                      <img
                        src={match.teams.home.logo}
                        alt={match.teams.home.name}
                      />

                    </div>

                    <h3>
                      {match.teams.home.name}
                    </h3>

                  </div>

                  <div className="match-time">

                    <span>
                      {time}
                    </span>

                    <small>
                      {match.league.name}
                    </small>

                  </div>

                  <div className="team">

                    <div className="team-logo">

                      <img
                        src={match.teams.away.logo}
                        alt={match.teams.away.name}
                      />

                    </div>

                    <h3>
                      {match.teams.away.name}
                    </h3>

                  </div>

                  <button
                    className="match-btn"
                    onClick={() =>
                      showMessage(
                        `${match.teams.home.name} vs ${match.teams.away.name} ⚽`
                      )
                    }
                  >
                    Details
                  </button>

                </div>

              );
            })}

        </div>

      </section>

      {/* ================= GALLERY ================= */}

      <section
        className="gallery-section"
        id="gallery"
      >

        <div className="section-heading">

          <div>

            <p>FOOTBALL MOMENTS</p>

            <h2>
              Game <span>Gallery</span>
            </h2>

          </div>

          <button
            className="view-btn"
            onClick={() =>
              showMessage(
                "More photos coming soon 📸"
              )
            }
          >
            View Gallery →
          </button>

        </div>

        <div className="gallery-grid">

          <div className="gallery-item gallery-large">

            <img
              src={gallery1}
              alt="Football match"
            />

            <div className="gallery-overlay">
              <span>01</span>
              <h3>Game Day</h3>
            </div>

          </div>

          <div className="gallery-item">

            <img
              src={gallery2}
              alt="Football training"
            />

            <div className="gallery-overlay">
              <span>02</span>
              <h3>Training</h3>
            </div>

          </div>

          <div className="gallery-item">

            <img
              src={gallery3}
              alt="Football team"
            />

            <div className="gallery-overlay">
              <span>03</span>
              <h3>Team Spirit</h3>
            </div>

          </div>

          <div className="gallery-item">

            <img
              src={gallery4}
              alt="Football"
            />

            <div className="gallery-overlay">
              <span>04</span>
              <h3>Passion</h3>
            </div>

          </div>

        </div>

      </section>

      {/* ================= TOURNAMENTS ================= */}

      <section
        className="tournaments-section"
        id="tournaments"
      >

        <div className="section-heading">

          <div>

            <p>THE BIGGEST EVENTS</p>

            <h2>
              Women's <span>Tournaments</span>
            </h2>

          </div>

          <button
            className="view-btn"
            onClick={() =>
              showMessage(
                "More tournaments coming soon 🏆"
              )
            }
          >
            Explore All →
          </button>

        </div>

        <div className="tournaments-grid">

          <div className="tournament-card">

            <div className="tournament-number">
              01
            </div>

            <div className="tournament-icon">
              🏆
            </div>

            <h3>
              Women's World Cup
            </h3>

            <p>
              The biggest stage in women's football.
              Follow teams, players and unforgettable
              moments.
            </p>

            <div className="tournament-info">
              <span>🌎 International</span>
              <span>⚽ 32 Teams</span>
            </div>

            <button
              onClick={() =>
                showMessage(
                  "Women's World Cup selected 🏆"
                )
              }
            >
              View Tournament →
            </button>

          </div>

          <div className="tournament-card featured">

            <div className="tournament-number">
              02
            </div>

            <div className="tournament-icon">
              ⭐
            </div>

            <h3>
              UEFA Women's Champions League
            </h3>

            <p>
              Europe's top clubs compete for the most
              prestigious trophy in women's club football.
            </p>

            <div className="tournament-info">
              <span>🇪🇺 Europe</span>
              <span>⚽ 18 Teams</span>
            </div>

            <button
              onClick={() =>
                showMessage(
                  "Champions League selected ⭐"
                )
              }
            >
              View Tournament →
            </button>

          </div>

          <div className="tournament-card">

            <div className="tournament-number">
              03
            </div>

            <div className="tournament-icon">
              🔥
            </div>

            <h3>
              Women's League
            </h3>

            <p>
              Discover exciting league matches and follow
              your favorite teams throughout the season.
            </p>

            <div className="tournament-info">
              <span>🌍 Global</span>
              <span>⚽ 24 Teams</span>
            </div>

            <button
              onClick={() =>
                showMessage(
                  "Women's League selected 🔥"
                )
              }
            >
              View Tournament →
            </button>

          </div>

        </div>

      </section>

      {/* ================= TOP PLAYERS ================= */}

      <section className="top-players-section">

        <div className="section-heading">

          <div>

            <p>PLAYER STATISTICS</p>

            <h2>
              Top <span>Performers</span>
            </h2>

          </div>

        </div>

        <div className="ranking-table">

          <div className="ranking-header">

            <span>#</span>
            <span>PLAYER</span>
            <span>GOALS</span>
            <span>ASSISTS</span>
            <span>RATING</span>

          </div>

          <div className="ranking-row">

            <strong>01</strong>

            <div className="ranking-player">

              <div className="mini-avatar">
                👩🏻
              </div>

              <div>
                <strong>
                  Alexia Putellas
                </strong>

                <small>
                  Spain
                </small>
              </div>

            </div>

            <span>24</span>
            <span>12</span>
            <b>9.4</b>

          </div>

          <div className="ranking-row">

            <strong>02</strong>

            <div className="ranking-player">

              <div className="mini-avatar">
                👩🏼
              </div>

              <div>

                <strong>
                  Aitana Bonmati
                </strong>

                <small>
                  Spain
                </small>

              </div>

            </div>

            <span>21</span>
            <span>15</span>
            <b>9.2</b>

          </div>

          <div className="ranking-row">

            <strong>03</strong>

            <div className="ranking-player">

              <div className="mini-avatar">
                👩🏽
              </div>

              <div>

                <strong>
                  Sam Kerr
                </strong>

                <small>
                  Australia
                </small>

              </div>

            </div>

            <span>20</span>
            <span>10</span>
            <b>9.0</b>

          </div>

          <div className="ranking-row">

            <strong>04</strong>

            <div className="ranking-player">

              <div className="mini-avatar">
                👩🏾
              </div>

              <div>

                <strong>
                  Lauren James
                </strong>

                <small>
                  England
                </small>

              </div>

            </div>

            <span>18</span>
            <span>13</span>
            <b>8.8</b>

          </div>

        </div>

      </section>

      {/* ================= FAN ZONE ================= */}

      <section
        className="fan-zone"
        id="fan-zone"
      >

        <div className="fan-content">

          <p>FOR THE FANS</p>

          <h2>
            This Game
            <br />
            Belongs To <span>Us.</span>
          </h2>

          <p className="fan-text">
            Football is more than a game. It's passion,
            friendship, confidence and unforgettable moments.
          </p>

          <button
            className="main-btn"
            onClick={() =>
              setShowJoinForm(true)
            }
          >
            Enter Fan Zone →
          </button>

        </div>

        <div className="fan-cards">

          <div className="fan-card">
            <div>💗</div>
            <strong>10K+</strong>
            <span>Fans</span>
          </div>

          <div className="fan-card">
            <div>🌎</div>
            <strong>30+</strong>
            <span>Countries</span>
          </div>

          <div className="fan-card">
            <div>⚽</div>
            <strong>500+</strong>
            <span>Matches</span>
          </div>

          <div className="fan-card">
            <div>🏆</div>
            <strong>100+</strong>
            <span>Stories</span>
          </div>

        </div>

      </section>

      {/* ================= REVIEWS ================= */}

      <section className="reviews-section">

        <div className="section-heading">

          <div>

            <p>OUR COMMUNITY</p>

            <h2>
              What Fans <span>Say</span>
            </h2>

          </div>

        </div>

        <div className="reviews-grid">

          <div className="review-card">

            <div className="stars">
              ★★★★★
            </div>

            <p>
              "Football Girls is such an inspiring place.
              I discovered so many amazing players here!"
            </p>

            <div className="review-user">

              <div className="user-avatar">
                M
              </div>

              <div>

                <strong>
                  Mariam
                </strong>

                <span>
                  Football Fan
                </span>

              </div>

            </div>

          </div>

          <div className="review-card">

            <div className="stars">
              ★★★★★
            </div>

            <p>
              "I love the community and the way it celebrates
              women's football. The design is amazing too!"
            </p>

            <div className="review-user">

              <div className="user-avatar">
                S
              </div>

              <div>

                <strong>
                  Sara
                </strong>

                <span>
                  Football Fan
                </span>

              </div>

            </div>

          </div>

          <div className="review-card">

            <div className="stars">
              ★★★★★
            </div>

            <p>
              "Finally a place made for girls who are passionate
              about football. Can't wait for the next match!"
            </p>

            <div className="review-user">

              <div className="user-avatar">
                N
              </div>

              <div>

                <strong>
                  Nour
                </strong>

                <span>
                  Football Fan
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= EVENTS ================= */}

      <section
        className="events-section"
        id="news"
      >

        <div className="section-heading">

          <div>

            <p>DON'T MISS OUT</p>

            <h2>
              Football <span>Events</span>
            </h2>

          </div>

        </div>

        <div className="events-list">

          <div className="event-card">

            <div className="event-date">

              <strong>24</strong>
              <span>AUG</span>

            </div>

            <div className="event-details">

              <span>
                ⚽ LIVE EVENT
              </span>

              <h3>
                Women's Football Night
              </h3>

              <p>
                Live match discussion & fan community
              </p>

            </div>

            <button
              onClick={() =>
                showMessage(
                  "You joined Football Night ⚽"
                )
              }
            >
              Join Event →
            </button>

          </div>

          <div className="event-card">

            <div className="event-date">

              <strong>29</strong>
              <span>AUG</span>

            </div>

            <div className="event-details">

              <span>
                🎤 COMMUNITY
              </span>

              <h3>
                Meet The Players
              </h3>

              <p>
                Stories, interviews and exclusive content
              </p>

            </div>

            <button
              onClick={() =>
                showMessage(
                  "You joined the event 🎤"
                )
              }
            >
              Join Event →
            </button>

          </div>

          <div className="event-card">

            <div className="event-date">

              <strong>03</strong>
              <span>SEP</span>

            </div>

            <div className="event-details">

              <span>
                🏆 TOURNAMENT
              </span>

              <h3>
                Championship Day
              </h3>

              <p>
                Follow the final match and celebrate the winners
              </p>

            </div>

            <button
              onClick={() =>
                showMessage(
                  "You joined Championship Day 🏆"
                )
              }
            >
              Join Event →
            </button>

          </div>

        </div>

      </section>

      {/* ================= NEWSLETTER ================= */}

      <section className="newsletter">

        <div>

          <p>
            STAY CONNECTED
          </p>

          <h2>
            Never Miss A Match.
          </h2>

          <span>
            Get football news and community updates.
          </span>

        </div>

        <form
          className="email-box"
          onSubmit={(e) => {

            e.preventDefault();

            showMessage(
              "You're subscribed! 💗"
            );

          }}
        >

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <button type="submit">
            Subscribe
          </button>

        </form>

      </section>

      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-logo">
          ⚽ Football<span>Girls</span>
        </div>

        <p>
          Made for girls who love football.
        </p>

        <div className="social">

          <span
            onClick={() =>
              showMessage(
                "Instagram coming soon 📸"
              )
            }
          >
            Instagram
          </span>

          <span
            onClick={() =>
              showMessage(
                "TikTok coming soon 🎵"
              )
            }
          >
            TikTok
          </span>

          <span
            onClick={() =>
              showMessage(
                "YouTube coming soon ▶️"
              )
            }
          >
            YouTube
          </span>

          <span
            onClick={() =>
              showMessage(
                "Facebook coming soon 💙"
              )
            }
          >
            Facebook
          </span>

        </div>

        <div className="copyright">
          © 2026 FootballGirls. All rights reserved.
        </div>

      </footer>

      {/* ================= JOIN MODAL ================= */}

      {showJoinForm && (

        <div className="join-modal">

          <div className="join-box">

            <button
              className="close-modal"
              onClick={() => {

                setShowJoinForm(false);
                setJoined(false);

              }}
            >
              ×
            </button>

            {!joined ? (

              <>
                <p>
                  JOIN THE COMMUNITY ⚽
                </p>

                <h2>
                  Welcome to FootballGirls
                </h2>

                <form onSubmit={handleJoin}>

                  <input
                    type="text"
                    placeholder="Your name"
                    value={userName}
                    onChange={(e) =>
                      setUserName(e.target.value)
                    }
                  />

                  <input
                    type="email"
                    placeholder="Your email"
                    value={userEmail}
                    onChange={(e) =>
                      setUserEmail(e.target.value)
                    }
                  />

                  <button
                    type="submit"
                    className="main-btn"
                  >
                    Join Community →
                  </button>

                </form>
              </>

            ) : (

              <>
                <div className="success-icon">
                  ✓
                </div>

                <h2>
                  Welcome, {userName}! 💗
                </h2>

                <p>
                  You are now part of the FootballGirls community.
                </p>

                <button
                  className="main-btn"
                  onClick={() => {

                    setShowJoinForm(false);
                    setJoined(false);
                    setUserName("");
                    setUserEmail("");

                  }}
                >
                  Continue
                </button>
              </>

            )}

          </div>

        </div>

      )}

      {/* ================= MESSAGE ================= */}

      {message && (
        <div className="toast">
          {message}
        </div>
      )}

    </div>
  );
}

export default App;