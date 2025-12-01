"use client";
import React, { useState } from "react";

const Icon = ({ children }: { children: React.ReactNode }) => (
  <div className="icon" aria-hidden>
    {children}
  </div>
);

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <div className="brand">
        <div className="logo" />
        <div style={{display: open ? 'block' : 'none'}}>
          <strong>StockDesk</strong>
          <div style={{fontSize:12,color:'var(--muted)'}}>Enterprise</div>
        </div>
      </div>

      <nav className="menu">
        <div className="item">
          <Icon>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Icon>
          <div className="label">Overview</div>
        </div>
        <div className="item">
          <Icon>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 17l6-10 4 6 4-8 4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Icon>
          <div className="label">Markets</div>
        </div>
        <div className="item">
          <Icon>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.5"/><rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.5"/><rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.5"/><rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.5"/></svg>
          </Icon>
          <div className="label">Projects</div>
        </div>
        <div className="item">
          <Icon>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2v20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M2 12h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </Icon>
          <div className="label">Analytics</div>
        </div>
      </nav>

      <div style={{flex:1}} />

      <div style={{width:'100%',padding:12}}>
        <div style={{fontSize:12,color:'var(--muted)'}}>Workspace</div>
        <div style={{marginTop:8,display:'flex',gap:8}}>
          <div style={{flex:1,background:'#071a2b',padding:8,borderRadius:8}}>Private</div>
          <div style={{width:36,height:36,borderRadius:8,background:'#072138'}} />
        </div>
      </div>
    </aside>
  );
}
