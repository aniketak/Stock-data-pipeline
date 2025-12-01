"use client";
import React from "react";

export default function Navbar(){
  return (
    <div className="topbar">
      <div className="left">
        <div style={{fontWeight:700}}>StockDesk</div>
        <div style={{color:'var(--muted)'}}>Insights</div>
        <div style={{color:'var(--muted)'}}>Reports</div>
        <div style={{color:'var(--muted)'}}>Integrations</div>
      </div>
      <div className="right">
        <button className="btn-innov">Create Project</button>
        <div style={{width:8}} />
        <div className="profile-btn">A</div>
      </div>
    </div>
  )
}
