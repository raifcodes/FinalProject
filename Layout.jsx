import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useApp } from "../state/AppContext";

export function Logo() {
  return <Link to="/" className="brand" aria-label="NEXORA home"><span className="brand-mark">N</span><span>NEXORA<span className="brand-sub">LOGISTICS</span></span></Link>;
}
export default function Layout({ children }) {
  const [menu, setMenu] = useState(false);
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const links = [["/","Overview"],["/shipments","Shipments"],["/create","New shipment"],["/profile","My profile"]];
  function signOut() { logout(); navigate("/"); setMenu(false); }
  return <div className="app-shell">
    <header className="topbar"><Logo />
      <button className="mobile-menu icon-button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation">☰</button>
      <nav className={menu ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {links.map(([to,label]) => <NavLink key={to} to={to} end={to==="/"} onClick={()=>setMenu(false)}>{label}</NavLink>)}
        {user?.role === "admin" && <NavLink to="/admin" onClick={()=>setMenu(false)}>Admin</NavLink>}
      </nav>
      <div className="top-actions">{user ? <><span className="user-chip">{user.name?.split(" ")[0] || "Account"}</span><button className="btn btn-ghost btn-small" onClick={signOut}>Sign out</button></> : <Link className="btn btn-primary btn-small" to="/login">Sign in <span>↗</span></Link>}</div>
    </header>
    <main id="main-content">{children}</main>
    <footer className="footer"><Logo/><span>Moving business forward. © 2026 NEXORA Logistics</span><span className="footer-status"><i/> All systems operational</span></footer>
  </div>;
}
export function PageHeading({eyebrow,title,description,action}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>;
}
export function Status({value}) {
  const cls = (value || "pending").toLowerCase().replaceAll(" ","-");
  return <span className={`status status-${cls}`}><i/>{value || "Unknown"}</span>;
}
export function LoadingState(){ return <div className="state-panel"><span className="spinner"/><p>Loading shipment data…</p></div>; }
export function EmptyState({title="Nothing here yet",text="Try changing your filters or create a new shipment."}){ return <div className="state-panel"><div className="empty-icon">⌁</div><h3>{title}</h3><p>{text}</p></div>; }
