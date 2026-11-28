import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../state/AppContext";
import { PageHeading, Status } from "../components/Layout";

export default function Home() {
  const { shipments, loading, apiError } = useApp();
  const [tracking,setTracking] = useState("");
  const navigate = useNavigate();
  const delivered = shipments.filter(s=>s.status==="Delivered").length;
  const active = shipments.filter(s=>s.status==="In Transit").length;
  function track(e){e.preventDefault(); if(tracking.trim()) navigate(`/shipments/${encodeURIComponent(tracking.trim())}`);}
  return <div className="page-wrap">
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> THE NEXT GENERATION OF FREIGHT</div>
        <h1>Every shipment.<br/><span>In its element.</span></h1>
        <p>One clear view of every mile. Track freight, manage handovers and keep your business moving with confidence.</p>
        <form className="track-form" onSubmit={track}><label className="sr-only" htmlFor="tracking">Enter tracking ID</label><span>⌕</span><input id="tracking" value={tracking} onChange={e=>setTracking(e.target.value)} placeholder="Enter your tracking ID…" required/><button className="btn btn-primary">Track shipment <b>→</b></button></form>
        <div className="hero-trust"><span>✦ Live shipment visibility</span><span>✦ Proof of delivery</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract 3D logistics route illustration"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="glow-ball"/><div className="route-line"/><div className="floating-card card-top"><span className="mini-dot"/> LIVE ROUTE <b>MUM → PUN</b></div><div className="truck-3d"><div className="truck-cab"/><div className="truck-box"><span>N</span></div><div className="wheel w1"/><div className="wheel w2"/><div className="wheel w3"/></div><div className="floating-card card-bottom"><span className="delivery-check">✓</span><div><b>On the move</b><small>ETA tomorrow, 10:30 AM</small></div></div><div className="art-caption">PRECISION IN EVERY DELIVERY</div></div>
    </section>
    {apiError && <div className="alert alert-error" role="alert">{apiError}</div>}
    <section className="stats-grid">
      <Stat label="Total shipments" value={loading?"—":shipments.length.toString().padStart(2,"0")} icon="▤" trend="Across all routes"/>
      <Stat label="In transit" value={loading?"—":active.toString().padStart(2,"0")} icon="↗" trend="Currently on the move"/>
      <Stat label="Delivered" value={loading?"—":delivered.toString().padStart(2,"0")} icon="✓" trend="Successfully completed"/>
      <Stat label="On-time rate" value="98.6%" icon="◷" trend="Last 30 days"/>
    </section>
    <section className="section-block"><PageHeading eyebrow="YOUR OPERATIONS" title="Recent shipments" description="A quick look at what's moving right now." action={<Link to="/shipments" className="text-link">View all shipments →</Link>}/>
      <div className="shipment-preview">{shipments.slice(0,4).map(s=><Link className="preview-row" to={`/shipments/${s.id}`} key={s.id}><div className="shipment-symbol">↗</div><div className="preview-main"><b>{s.sender || "Sender not provided"}</b><small>{s.id} · {s.origin} <span>→</span> {s.destination}</small></div><Status value={s.status}/><div className="preview-eta"><small>ETA</small><b>{s.eta || "TBC"}</b></div><span className="row-arrow">↗</span></Link>)}
        {!loading && shipments.length===0 && <div className="inline-empty">No shipments yet. <Link to="/create">Create your first shipment</Link>.</div>}
      </div>
    </section>
    <section className="bottom-cta"><div><div className="eyebrow">READY WHEN YOU ARE</div><h2>Make every delivery<br/>a better experience.</h2></div><Link className="btn btn-primary" to="/create">Create a shipment <span>→</span></Link></section>
  </div>;
}
function Stat({label,value,icon,trend}){return <article className="stat-card"><div className="stat-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><small>{trend}</small></article>}
