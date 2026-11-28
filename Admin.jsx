import React,{useMemo,useState} from "react";
import {Navigate} from "react-router-dom";
import {useApp} from "../state/AppContext";
import {PageHeading,Status,LoadingState,EmptyState} from "../components/Layout";

export default function Admin(){
 const {user,shipments,loading,apiError,updateShipment,deleteShipment,refreshShipments}=useApp();
 const [editing,setEditing]=useState(null);const [draft,setDraft]=useState({});const [busy,setBusy]=useState(false);const [notice,setNotice]=useState("");
 if(user?.role!=="admin")return <Navigate to="/login" replace/>;
 const delayed=shipments.filter(s=>s.status==="Delayed").length;
 async function remove(id){if(!confirm(`Delete shipment ${id}? This cannot be undone.`))return;setBusy(true);try{await deleteShipment(id);setNotice(`${id} deleted.`)}catch(e){setNotice(e.message)}finally{setBusy(false)}}
 function startEdit(s){setEditing(s.id);setDraft({status:s.status,driver:s.driver,vehicle:s.vehicle,eta:s.eta});}
 async function save(){setBusy(true);try{await updateShipment(editing,draft);setNotice(`${editing} updated.`);setEditing(null)}catch(e){setNotice(e.message)}finally{setBusy(false)}}
 return <div className="page-wrap"><PageHeading eyebrow="OWNER CONTROL CENTRE" title="Admin dashboard" description="Monitor network activity and manage shipment records." action={<button className="btn btn-ghost" onClick={refreshShipments}>↻ Refresh data</button>}/>
 <div className="admin-banner"><div><span className="admin-shield">◆</span><div><b>Owner access enabled</b><small>Signed in as {user.email}. This area is hidden from customer navigation.</small></div></div><span className="secure-label">● SECURE SESSION</span></div>
 <div className="stats-grid admin-stats"><AdminStat label="Total shipments" value={shipments.length}/><AdminStat label="In transit" value={shipments.filter(s=>s.status==="In Transit").length}/><AdminStat label="Delivered" value={shipments.filter(s=>s.status==="Delivered").length}/><AdminStat label="Needs attention" value={delayed}/></div>
 <section className="panel admin-panel"><div className="section-title-inline"><div><div className="eyebrow">DATA MANAGEMENT</div><h2>Shipment inventory</h2></div><span className="count-pill">{shipments.length} records</span></div>{notice&&<div className="alert alert-success" role="status">{notice}</div>}{apiError&&<div className="alert alert-error">{apiError}</div>}
 {loading?<LoadingState/>:shipments.length===0?<EmptyState title="No shipment records"/>:<div className="table-wrap"><table><thead><tr><th>Shipment / Sender</th><th>Route</th><th>Status</th><th>Driver</th><th>Actions</th></tr></thead><tbody>{shipments.map(s=><tr key={s.id}><td><b className="id-text">{s.id}</b><small className="truncate-name">{s.sender||"Sender missing"}</small></td><td>{s.origin} → {s.destination}</td><td>{editing===s.id?<select value={draft.status} onChange={e=>setDraft({...draft,status:e.target.value})}><option>Pending</option><option>In Transit</option><option>Delivered</option><option>Delayed</option></select>:<Status value={s.status}/>}</td><td>{editing===s.id?<input className="table-input" value={draft.driver||""} onChange={e=>setDraft({...draft,driver:e.target.value})}/>:s.driver||"—"}</td><td>{editing===s.id?<div className="action-group"><button disabled={busy} onClick={save}>Save</button><button onClick={()=>setEditing(null)}>Cancel</button></div>:<div className="action-group"><button onClick={()=>startEdit(s)}>Edit</button><button className="danger-action" disabled={busy} onClick={()=>remove(s.id)}>Delete</button></div>}</td></tr>)}</tbody></table></div>}</section>
 <p className="admin-warning">Security note: this demo hides admin routes in the client only. A real deployment must enforce roles, authentication and authorization on a trusted backend before allowing writes or deletes.</p></div>;
}
function AdminStat({label,value}){return <article className="stat-card"><div className="stat-top"><span>{label}</span><i>◈</i></div><strong>{value}</strong><small>Live demo data</small></article>}
