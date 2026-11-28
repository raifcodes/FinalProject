import React,{useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {useApp} from "../state/AppContext";
import {Logo} from "../components/Layout";

export default function Auth(){
 const [mode,setMode]=useState("login");const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");
 const {saveUser}=useApp();const navigate=useNavigate();
 function submit(e){e.preventDefault();setError("");if(!email.includes("@")||password.length<6){setError("Enter a valid email and a password with at least 6 characters.");return;}
  if(email.toLowerCase()==="admin@nexora.in"&&password==="Nexora@123"){saveUser({name:"NEXORA Owner",email,role:"admin"});navigate("/admin");return;}
  const customer={name:name.trim()||email.split("@")[0],email,role:"customer"};saveUser(customer);
  const users=JSON.parse(localStorage.getItem("nexora-customers")||"[]");if(mode==="signup"&&!users.some(u=>u.email===email))localStorage.setItem("nexora-customers",JSON.stringify([...users,customer]));navigate("/profile");
 }
 return <div className="auth-screen"><div className="auth-card"><Logo/><div className="eyebrow">WELCOME TO NEXORA</div><h1>{mode==="login"?"Good to see you.":"Create your account."}</h1><p>Sign in to follow shipments and manage your delivery details.</p><div className="auth-tabs"><button className={mode==="login"?"selected":""} onClick={()=>setMode("login")}>Sign in</button><button className={mode==="signup"?"selected":""} onClick={()=>setMode("signup")}>Create account</button></div>
 <form onSubmit={submit}>{mode==="signup"&&<label className="field"><span>Full name</span><input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/></label>}<label className="field"><span>Email address</span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" required/></label><label className="field"><span>Password</span><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" required minLength="6"/></label>{error&&<div className="alert alert-error" role="alert">{error}</div>}<button className="btn btn-primary btn-full">{mode==="login"?"Sign in →":"Create account →"}</button></form>
 <div className="demo-credentials"><b>Demo owner access</b><span>admin@nexora.in</span><span>Nexora@123</span><small>Replace this demo authentication before production.</small></div><Link to="/" className="back-home">← Back to home</Link></div></div>;
}
