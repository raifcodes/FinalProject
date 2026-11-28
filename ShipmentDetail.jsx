import React from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../state/AppContext";
import { EmptyState, LoadingState, PageHeading, Status } from "../components/Layout";

export default function ShipmentDetail(){
 const {id}=useParams(); const {shipments,loading,updateShipment}=useApp(); const s=shipments.find(x=>x.id===id);
 if(loading)return <div className="page-wrap"><LoadingState/></div>;
 if(!s)return <div className="page-wrap"><EmptyState title="Shipment not found" text="Check the tracking number and try again."/><Link to="/shipments" className="btn btn-primary">Back to shipments</Link></div>;
 const steps=[["Shipment created","Consignment details received"],["Picked up",s.origin],["In transit","Moving through the NEXORA network"],["Out for delivery",s.destination],["Delivered","Proof of delivery recorded"]];
 const current=s.status==="Delivered"?4:s.status==="In Transit"?2:s.status==="Delayed"?2:s.status==="Pending"?0:1;
 async function markDelivered(){await updateShipment(s.id,{status:"Delivered",progress:100,pod:true});}
 return <div className="page-wrap"><PageHeading eyebrow="TRACKING DETAILS" title={s.id} description="Full journey visibility and delivery information." action={<Status value={s.status}/>}/>
 <div className="detail-grid"><section className="panel detail-main"><div className="route-heading"><div><small>FROM</small><h2>{s.origin}</h2></div><div className="route-connector">━━━━ ✈ ━━━━</div><div><small>TO</small><h2>{s.destination}</h2></div></div>
 <div className="progress-head"><b>Journey progress</b><strong>{s.progress||0}%</strong></div><div className="progress-track"><span style={{width:`${s.progress||0}%`}}/></div>
 <h3 className="subheading">Tracking activity</h3><div className="timeline">{steps.map((step,i)=><div className={`timeline-step ${i<=current?"complete":""}`} key={step[0]}><span className="timeline-dot">{i<current?"✓":i===current?"•":""}</span><div><b>{step[0]}</b><small>{step[1]}</small></div>{i===current&&<em>Current</em>}</div>)}</div>
 </section><aside className="panel detail-side"><div className="eyebrow">SHIPMENT SUMMARY</div><Info label="Sender" value={s.sender||"Not specified"}/><Info label="Receiver" value={s.receiver||"Not specified"}/><Info label="Estimated delivery" value={s.eta||"To be confirmed"}/><Info label="Driver" value={s.driver||"Not assigned"}/><Info label="Vehicle" value={s.vehicle||"Not assigned"}/><Info label="Cargo weight" value={s.weight||"Not specified"}/><div className="pod-box"><span className="pod-icon">▣</span><div><b>Proof of delivery</b><small>{s.pod?"Delivery confirmation available":"Awaiting delivery confirmation"}</small></div><Status value={s.pod?"Delivered":"Pending"}/></div>{s.status!=="Delivered"&&<button className="btn btn-primary btn-full" onClick={markDelivered}>Demo: mark delivered</button>}<p className="micro-note">Demo action for testing only. Production delivery confirmation should be verified by an authorized driver.</p></aside></div></div>;
}
function Info({label,value}){return <div className="info-line"><small>{label}</small><b>{value}</b></div>}
