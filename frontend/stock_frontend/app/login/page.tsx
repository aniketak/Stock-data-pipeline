"use client";
import React from 'react';

export default function Login(){
  return (
    <div style={{maxWidth:520,margin:'40px auto',padding:24,background:'rgba(255,255,255,0.02)',borderRadius:12}}>
      <h2>Sign in to StockDesk</h2>
      <form style={{display:'flex',flexDirection:'column',gap:12,marginTop:12}} onSubmit={(e)=>{e.preventDefault();alert('Login dummy')}}>
        <input placeholder="Email" required style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit'}} />
        <input placeholder="Password" type="password" required style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit'}} />
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <label style={{display:'flex',alignItems:'center',gap:8}}><input type="checkbox"/> Remember me</label>
          <a href="#" style={{color:'var(--muted)'}}>Forgot?</a>
        </div>
        <button className="btn-innov" type="submit">Sign in</button>
      </form>
    </div>
  )
}
