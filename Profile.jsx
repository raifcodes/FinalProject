import React from "react";
import {Link,Navigate} from "react-router-dom";
import {useApp} from "../state/AppContext";
import {PageHeading,Status,EmptyState} from "../components/Layout";

export default function Profile(){
 const {user,shipments}=useApp();if(!user)return <Navigate to="/login" replace/>;
 const mine=shipments.filter(s=>s.createdBy===user.email);
 return <div className="page-wrap"><PageHeading eyebrow="YOUR NEXORA ACCOUNT" title="My profile" description="Your account information and shipment activity."/>
 <div className="profile-grid"><section className="panel profile-card"><div className="avatar">{(user.name||"U").slice(0,1).toUpperCase()}</div><h2>{user.name}</h2><p>{user.email}</p><span className="role-pill">{user.role==="admin"?"Administrator":"Customer account"}</span><div className="profile-divider"/><div className="info-line"><small>Account type</small><b>{user.role==="admin"?"Owner / Admin":"Customer"}</b></div><div className="info-line"><small>Member since</small><b>November 2026</b></div><Link to="/shipments" className="btn btn-ghost btn-full">Browse shipments</Link></section>
 <section className="panel profile-activity"><div className="section-title-inline"><div><div className="eyebrow">YOUR ACTIVITY</div><h2>Shipment history</h2></div><span className="count-pill">{mine.length} created</span></div>{mine.length===0?<EmptyState title="Your shipment history is empty" text="Shipments you create will appear here."/>:mine.map(s=><Link to={`/shipments/${s.id}`} className="history-row" key={s.id}><div><b>{s.id}</b><small>{s.origin} → {s.destination}</small></div><Status value={s.status}/></Link>)}<p className="micro-note">Profile details in this demo are stored in this browser only.</p></section></div></div>;
}
