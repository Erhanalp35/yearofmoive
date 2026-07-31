"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Movie } from "../types";
import { defaultMovie } from "../types";

function PreviewImage({ src, title }: { src: string; title: string }) {
  const [bad, setBad] = useState(false);
  useEffect(() => setBad(false), [src]);
  if (!src || bad) return <div className="image-fallback"><span>✦</span><p>No image selected</p></div>;
  return <img src={src} alt={`${title} preview`} onError={() => setBad(true)} />;
}

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [movie, setMovie] = useState<Movie>(defaultMovie);
  const [original, setOriginal] = useState<Movie>(defaultMovie);
  const [loginError, setLoginError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const dirty = useMemo(() => JSON.stringify(movie) !== JSON.stringify(original), [movie, original]);
  useEffect(() => { fetch("/api/movie").then(r => r.json()).then(d => { setMovie(d.movie); setOriginal(d.movie); }).catch(() => {}); }, []);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    addEventListener("beforeunload", warn); return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  const login = async (e: FormEvent) => {
    e.preventDefault(); setLoginError("");
    const response = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const data = await response.json();
    if (!response.ok) return setLoginError(data.error ?? "Access denied.");
    setToken(data.token); setPassword("");
  };

  const validate = () => {
    if (!movie.title.trim() || !movie.synopsis.trim()) return "Title and synopsis are required.";
    if (movie.awardYear < 1888 || movie.awardYear > 2200) return "Enter a valid award year.";
    if (movie.rating < 0 || movie.rating > 10) return "IMDb rating must be between 0 and 10.";
    if (!movie.genres.length || movie.genres.some(g => !g.trim())) return "Add at least one genre.";
    if (!movie.cast.length || movie.cast.some(p => !p.actor.trim() || !p.character.trim())) return "Every cast member needs an actor and character.";
    return "";
  };

  const save = async () => {
    const error = validate(); if (error) return setMessage(error);
    setSaving(true); setMessage("");
    const response = await fetch("/api/movie", { method:"POST", headers:{ "Content-Type":"application/json", Authorization:`Bearer ${token}` }, body:JSON.stringify(movie) });
    const data = await response.json(); setSaving(false);
    if (!response.ok) return setMessage(data.error ?? "Could not save your changes.");
    setMovie(data.movie); setOriginal(data.movie); setToast("Winner published successfully"); setTimeout(() => setToast(""), 3000);
  };

  const upload = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return setMessage("Choose a JPG, PNG, WebP, or GIF under 5 MB.");
    const form = new FormData(); form.append("file", file); setMessage("Uploading image…");
    const response = await fetch("/api/media", { method:"POST", headers:{ Authorization:`Bearer ${token}` }, body:form });
    const data = await response.json();
    if (!response.ok) return setMessage(data.error ?? "Image upload failed.");
    setMovie({ ...movie, imageUrl:data.url }); setMessage("Image ready. Save to publish it.");
  };

  if (!token) return <main className="login-wrap"><section className="login-card"><a className="brand" href="/"><span className="brand-mark">F</span><span>FRAME<br />OF THE YEAR</span></a><div className="section-kicker"><span>Private room</span><i></i></div><h1>Enter the<br />screening room.</h1><p>Sign in to curate the current Movie of the Year selection.</p><form onSubmit={login}><div className="field"><label htmlFor="password">Moderator password</label><input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoFocus required placeholder="Enter password" />{loginError && <span className="field-error" role="alert">{loginError}</span>}</div><button className="primary-button" type="submit">Enter moderation →</button><a className="text-button" href="/">← Return to the feature</a></form></section></main>;

  return <main className="admin-page">
    <header className="admin-bar"><a className="brand" href="/"><span className="brand-mark">F</span><span>MODERATION<br />STUDIO</span></a><div><a className="text-button" href="/" target="_blank">View site ↗</a><button className="text-button" onClick={() => setToken("")}>Log out</button></div></header>
    <div className="admin-grid">
      <section className="editor-pane">
        <div className="admin-heading"><div><h1>Curate the winner.</h1><p>Every saved edit appears on the public feature immediately.</p></div><span className="status-dot">{dirty ? "Unsaved" : "Published"}</span></div>
        <div className="form-section"><h2>01 — Film identity</h2><div className="field-grid"><div className="field"><label htmlFor="title">Movie title</label><input id="title" value={movie.title} onChange={e => setMovie({...movie,title:e.target.value})} /></div><div className="field"><label htmlFor="year">Award year</label><input id="year" type="number" min="1888" max="2200" value={movie.awardYear} onChange={e => setMovie({...movie,awardYear:Number(e.target.value)})} /></div><div className="field"><label htmlFor="rating">IMDb rating</label><input id="rating" type="number" min="0" max="10" step="0.1" value={movie.rating} onChange={e => setMovie({...movie,rating:Number(e.target.value)})} /></div><div className="field"><label htmlFor="genres">Genres, separated by commas</label><input id="genres" value={movie.genres.join(", ")} onChange={e => setMovie({...movie,genres:e.target.value.split(",").map(v=>v.trim())})} /></div></div><div className="field"><label htmlFor="synopsis">Synopsis</label><textarea id="synopsis" value={movie.synopsis} onChange={e => setMovie({...movie,synopsis:e.target.value})} /></div></div>
        <div className="form-section"><h2>02 — Feature artwork</h2><div className="field"><label htmlFor="imageUrl">Image URL</label><input id="imageUrl" type="url" value={movie.imageUrl} onChange={e => setMovie({...movie,imageUrl:e.target.value})} placeholder="https://…" /></div><div className="image-controls"><label className="upload-label">Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => upload(e.target.files?.[0])} /></label>{movie.imageUrl && <button className="danger-button" onClick={() => setMovie({...movie,imageUrl:""})}>Remove image</button>}<small>JPG, PNG, WebP or GIF · Max 5 MB</small></div></div>
        <div className="form-section"><h2>03 — Cast</h2>{movie.cast.map((person,index) => <div className="cast-editor-row" key={index}><span>{String(index+1).padStart(2,"0")}</span><input aria-label={`Actor ${index+1}`} placeholder="Actor name" value={person.actor} onChange={e => { const cast=[...movie.cast]; cast[index]={...person,actor:e.target.value}; setMovie({...movie,cast}); }} /><input aria-label={`Character ${index+1}`} placeholder="Character" value={person.character} onChange={e => { const cast=[...movie.cast]; cast[index]={...person,character:e.target.value}; setMovie({...movie,cast}); }} /><button className="danger-button" aria-label={`Remove ${person.actor || "cast member"}`} onClick={() => setMovie({...movie,cast:movie.cast.filter((_,i)=>i!==index)})}>×</button></div>)}<button className="add-cast" onClick={() => setMovie({...movie,cast:[...movie.cast,{actor:"",character:""}]})}>＋ Add cast member</button></div>
        <div className="form-actions"><button className="primary-button" disabled={saving || !dirty} onClick={save}>{saving ? "Saving…" : "Save & publish"}</button><button className="secondary-button" disabled={!dirty} onClick={() => {setMovie(original);setMessage("");}}>Discard</button>{message && <span className="save-message" role="status">{message}</span>}</div>
      </section>
      <aside className="preview-pane"><div className="preview-label"><span>Live preview</span><span>Homepage card</span></div><div className="mini-preview"><div className="mini-poster"><PreviewImage src={movie.imageUrl} title={movie.title} /></div><div className="mini-content"><small>Movie of the year · {movie.awardYear}</small><h2>{movie.title || "Untitled film"}</h2><div className="mini-meta"><strong>IMDb {Number(movie.rating || 0).toFixed(1)}</strong><span>{movie.genres.filter(Boolean).join(" · ")}</span></div><p>{movie.synopsis || "Your synopsis will appear here."}</p><div className="mini-cast">{movie.cast.slice(0,4).map((person,i) => <div key={i}><strong>{person.actor || "Actor"}</strong><span>{person.character || "Character"}</span></div>)}</div></div></div></aside>
    </div>{toast && <div className="toast" role="status">✓ {toast}</div>}
  </main>;
}
