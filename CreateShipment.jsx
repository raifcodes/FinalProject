import React,{useState} from "react";
import {useNavigate} from "react-router-dom";
import {useApp} from "../state/AppContext";
import {PageHeading} from "../components/Layout";

const initial={sender:"",receiver:"",origin:"",destination:"",priority:"Standard",weight:"",eta:"",driver:"Not assigned",vehicle:""};
export default function CreateShipment(){
 const [step,setStep]=useState(1); const [data,setData]=useState(initial); const [errors,setErrors]=useState({}); const [saving,setSaving]=useState(false); const [message,setMessage]=useState("");
 const {createShipment,user}=useApp(); const navigate=useNavigate();
 function change(e){setData({...data,[e.target.name]:e.target.value});setErrors({...errors,[e.target.name]:""});}
 function validate(){
  const required=step===1?["sender","receiver"]:["origin","destination","weight","eta"];
  const next={}; required.forEach(k=>{if(!String(data[k]||"").trim())next[k]="This field is required.";});
  if(step===2&&data.eta&&data.eta<new Date().toISOString().slice(0,10))next.eta="Choose today or a future date.";
  setErrors(next); return Object.keys(next).length===0;
 }
 async function submit(e){e.preventDefault();setMessage("");if(!validate())return;if(step===1){setStep(2);return;}setSaving(true);
  try{const id=`NX-${Math.floor(20500+Math.random()*49000)}`;await createShipment({id,...data,status:"Pending",progress:5,pod:false,createdBy:user?.email||"guest"});navigate(`/shipments/${id}`);}
  catch(err){setMessage(err.message||"Unable to save shipment.");}finally{setSaving(false);}
 }
 return <div className="page-wrap narrow-page"><PageHeading eyebrow="NEW CONSIGNMENT" title="Create a shipment" description="A few details now. A smoother delivery later."/>
 <div className="stepper"><div className={step>=1?"active":""}><i>1</i><span>People</span></div><span className="step-line"/><div className={step>=2?"active":""}><i>2</i><span>Journey & cargo</span></div></div>
 <form className="panel form-panel" onSubmit={submit} noValidate><div className="form-section-title"><span>STEP 0{step}</span><h2>{step===1?"Who is sending and receiving?":"Where is it going?"}</h2><p>{step===1?"Add the contact details for this consignment.":"Set the route, cargo and expected arrival."}</p></div>
 {step===1?<div className="form-grid"><Field label="Sender / company" name="sender" value={data.sender} onChange={change} error={errors.sender} placeholder="e.g. Acme Industries"/><Field label="Receiver / company" name="receiver" value={data.receiver} onChange={change} error={errors.receiver} placeholder="e.g. Northstar Retail"/></div>:
 <div className="form-grid"><Field label="Pickup location" name="origin" value={data.origin} onChange={change} error={errors.origin} placeholder="City, state"/><Field label="Delivery location" name="destination" value={data.destination} onChange={change} error={errors.destination} placeholder="City, state"/><Field label="Cargo weight" name="weight" value={data.weight} onChange={change} error={errors.weight} placeholder="e.g. 350 kg"/><Field label="Estimated delivery" name="eta" type="date" value={data.eta} onChange={change} error={errors.eta}/><label className="field"><span>Priority</span><select name="priority" value={data.priority} onChange={change}><option>Standard</option><option>Express</option><option>High</option></select></label><Field label="Vehicle registration (optional)" name="vehicle" value={data.vehicle} onChange={change} placeholder="MH 00 AB 0000"/></div>}
 {message&&<div className="alert alert-error" role="alert">{message}</div>}<div className="form-actions">{step===2&&<button type="button" className="btn btn-ghost" onClick={()=>setStep(1)}>← Back</button>}<button className="btn btn-primary" disabled={saving}>{saving?"Saving…":step===1?"Continue →":"Create shipment ↗"}</button></div>
 </form></div>;
}
function Field({label,name,value,onChange,error,placeholder,type="text"}){return <label className="field"><span>{label}</span><input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder||""} aria-invalid={!!error} aria-describedby={error?`${name}-error`:undefined}/>{error&&<small className="field-error" id={`${name}-error`} role="alert">{error}</small>}</label>}
