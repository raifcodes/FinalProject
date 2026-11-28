import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../state/AppContext";
import { EmptyState, LoadingState, PageHeading, Status } from "../components/Layout";

export default function Shipments(){
  const {shipments,loading,apiError}=useApp();
  const [query,setQuery]=useState(""); const [status,setStatus]=useState("All"); const [sort,setSort]=useState("newest"); const [page,setPage]=useState(1);
  const pageSize=5;
  const filtered=useMemo(()=>shipments.filter(s=>{
    const q=query.toLowerCase();
    return (!q || [s.id,s.sender,s.receiver,s.origin,s.destination].join(" ").toLowerCase().includes(q)) && (status==="All"||s.status===status);
  }).sort((a,b)=>sort==="newest"?b.id.localeCompare(a.id):a.id.localeCompare(b.id)),[shipments,query,status,sort]);
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  const visible=filtered.slice((page-1)*pageSize,page*pageSize);
  return <div className="page-wrap"><PageHeading eyebrow="FREIGHT CONTROL" title="All shipments" description="Search, filter and follow every consignment in your network." action={<Link to="/create" className="btn btn-primary">＋ New shipment</Link>}/>
    {apiError&&<div className="alert alert-error" role="alert">{apiError}</div>}
    <section className="panel"><div className="toolbar"><div className="search-box"><span>⌕</span><input aria-label="Search shipments" placeholder="Search ID, sender, receiver or route…" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}}/></div><select aria-label="Filter by status" value={status} onChange={e=>{setStatus(e.target.value);setPage(1)}}><option>All</option><option>Pending</option><option>In Transit</option><option>Delivered</option><option>Delayed</option></select><select aria-label="Sort shipments" value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></div>
      {loading?<LoadingState/>:visible.length===0?<EmptyState title="No matching shipments" text="Try a different search or status filter."/>:
      <div className="table-wrap"><table><thead><tr><th>Shipment</th><th>Route</th><th>Receiver</th><th>ETA</th><th>Status</th><th></th></tr></thead><tbody>{visible.map(s=><tr key={s.id}><td><b className="id-text">{s.id}</b><small>{s.priority} priority</small></td><td><b>{s.origin}</b><small>↓ {s.destination}</small></td><td><span className="truncate-name" title={s.receiver}>{s.receiver||"Not specified"}</span></td><td>{s.eta||"TBC"}</td><td><Status value={s.status}/></td><td><Link className="row-arrow" to={`/shipments/${s.id}`} aria-label={`View ${s.id}`}>↗</Link></td></tr>)}</tbody></table></div>}
      <div className="pagination"><span>Showing {filtered.length?((page-1)*pageSize+1):0}–{Math.min(page*pageSize,filtered.length)} of {filtered.length}</span><div><button disabled={page<=1} onClick={()=>setPage(page-1)} aria-label="Previous page">←</button><span>{page} / {pages}</span><button disabled={page>=pages} onClick={()=>setPage(page+1)} aria-label="Next page">→</button></div></div>
    </section>
  </div>;
}
