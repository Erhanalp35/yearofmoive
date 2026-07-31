"use client";

import { useEffect, useState } from "react";
import type { Movie } from "./types";
import { defaultMovie } from "./types";

function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const saved = localStorage.getItem("moy-theme") as "dark" | "light" | null;
    const next = saved ?? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("moy-theme", next);
    document.documentElement.dataset.theme = next;
  };
  return <button className="icon-button" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}><span aria-hidden>{theme === "dark" ? "☼" : "◐"}</span></button>;
}

function MovieImage({ src, title }: { src: string; title: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) return <div className="image-fallback"><span>✦</span><p>Image unavailable</p></div>;
  return <img src={src} alt={`${title} cinematic artwork`} onError={() => setFailed(true)} />;
}

export default function Home() {
  const [movie, setMovie] = useState<Movie>(defaultMovie);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/movie").then((r) => r.ok ? r.json() : Promise.reject()).then((data) => setMovie(data.movie)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <main className="site-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Frame of the Year home"><span className="brand-mark">F</span><span>FRAME<br />OF THE YEAR</span></a>
        <div className="nav-actions"><a href="#cast">The cast</a><ThemeToggle /><a className="admin-link" href="/admin">Moderate <span>↗</span></a></div>
      </nav>

      <section className={`hero ${loading ? "is-loading" : ""}`} id="top">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span>Independent selection</span><i></i><span>{movie.awardYear}</span></div>
          <h1>Movie<br />of the <em>year.</em></h1>
          <p className="hero-intro">One film. One year. A story that stayed with us long after the final frame.</p>
          <a className="scroll-cue" href="#winner"><span>Discover the winner</span><b>↓</b></a>
        </div>
        <div className="hero-art reveal delay-one" aria-hidden="true">
          <span className="orb orb-one"></span><span className="orb orb-two"></span>
          <div className="year-ghost">{String(movie.awardYear).slice(-2)}</div>
          <div className="film-lines"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
        <div className="hero-index"><span>01</span><i></i><span>03</span></div>
      </section>

      <section className="winner" id="winner">
        <div className="poster-wrap reveal">
          <div className="poster"><MovieImage src={movie.imageUrl} title={movie.title} /></div>
          <span className="poster-caption">THE DEFINING FILM OF {movie.awardYear}</span>
        </div>
        <article className="movie-details reveal delay-one">
          <div className="section-kicker"><span>01</span><i></i><span>The winner</span></div>
          <h2>{movie.title}</h2>
          <div className="meta-row">
            <div className="rating"><span>IMDb</span><strong>{movie.rating.toFixed(1)}</strong><small>/ 10</small></div>
            <div className="genres">{movie.genres.map((genre) => <span key={genre}>{genre}</span>)}</div>
          </div>
          <p className="synopsis">{movie.synopsis}</p>
          <blockquote>“Cinema is the art of what remains unsaid.”</blockquote>
        </article>
      </section>

      <section className="cast-section" id="cast">
        <div className="cast-heading reveal"><div><div className="section-kicker"><span>02</span><i></i><span>The ensemble</span></div><h2>Faces behind<br />the <em>story.</em></h2></div><p>A remarkable ensemble, each performance leaving an indelible mark on the screen.</p></div>
        <div className="cast-list">
          {movie.cast.map((person, index) => <article className="cast-card reveal" key={`${person.actor}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{person.actor}</h3><p>as {person.character}</p></div><b aria-hidden>↗</b></article>)}
        </div>
      </section>

      <footer><div className="brand footer-brand"><span className="brand-mark">F</span><span>FRAME<br />OF THE YEAR</span></div><p>Celebrating stories that move us.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
