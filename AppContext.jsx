import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nexora-user") || "null"); } catch { return null; }
  });

  async function refreshShipments() {
    setLoading(true); setApiError("");
    try {
      const response = await fetch(`${API}/shipments`);
      if (!response.ok) throw new Error("The shipment service returned an error.");
      setShipments(await response.json());
    } catch (error) {
      setApiError("Can't reach the demo API. Start it with npm run api, then refresh.");
    } finally { setLoading(false); }
  }
  useEffect(() => { refreshShipments(); }, []);

  function saveUser(nextUser) {
    setUser(nextUser);
    localStorage.setItem("nexora-user", JSON.stringify(nextUser));
  }
  function logout() { setUser(null); localStorage.removeItem("nexora-user"); }

  async function createShipment(payload) {
    const response = await fetch(`${API}/shipments`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
    if (!response.ok) throw new Error("Could not create shipment.");
    await refreshShipments();
  }
  async function updateShipment(id, payload) {
    const response = await fetch(`${API}/shipments/${id}`, { method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
    if (!response.ok) throw new Error("Could not update shipment.");
    await refreshShipments();
  }
  async function deleteShipment(id) {
    const response = await fetch(`${API}/shipments/${id}`, { method:"DELETE" });
    if (!response.ok) throw new Error("Could not delete shipment.");
    await refreshShipments();
  }

  const value = useMemo(() => ({ shipments, loading, apiError, user, saveUser, logout, refreshShipments, createShipment, updateShipment, deleteShipment }), [shipments, loading, apiError, user]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export const useApp = () => useContext(AppContext);
