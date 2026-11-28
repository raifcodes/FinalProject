import React,{Suspense,lazy} from "react";
import {Routes,Route} from "react-router-dom";
import Layout from "./components/Layout";
import {LoadingState} from "./components/Layout";
const Home=lazy(()=>import("./pages/Home"));
const Shipments=lazy(()=>import("./pages/Shipments"));
const ShipmentDetail=lazy(()=>import("./pages/ShipmentDetail"));
const CreateShipment=lazy(()=>import("./pages/CreateShipment"));
const Auth=lazy(()=>import("./pages/Auth"));
const Profile=lazy(()=>import("./pages/Profile"));
const Admin=lazy(()=>import("./pages/Admin"));
const Contact=lazy(()=>import("./pages/Contact"));
function NotFound(){return <div className="page-wrap"><h1>Page not found</h1><a className="btn btn-primary" href="/">Return home</a></div>}
export default function App(){return <Layout><Suspense fallback={<LoadingState/>}><Routes>
<Route path="/" element={<Home/>}/><Route path="/shipments" element={<Shipments/>}/><Route path="/shipments/:id" element={<ShipmentDetail/>}/><Route path="/create" element={<CreateShipment/>}/><Route path="/login" element={<Auth/>}/><Route path="/profile" element={<Profile/>}/><Route path="/admin" element={<Admin/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/>
</Routes></Suspense></Layout>}
