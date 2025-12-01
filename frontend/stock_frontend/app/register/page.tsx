"use client";
import React, { useState } from 'react';

export default function Register(){
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const payload = {
      email,
      password,
      confirm_password: confirmPassword,
      full_name: `${firstName} ${lastName}`.trim(),
      roles: ['user']
    };

    setLoading(true);
    try {
      const res = await fetch('http://127.0.0.1:8000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const msg = data.detail || data.message || `Request failed: ${res.status}`;
        setError(msg as string);
      } else {
        const data = await res.json();
        setSuccess('Account created. Please check your email (if applicable) and proceed to login.');
        // optionally reset form
        setFirstName(''); setLastName(''); setEmail(''); setCompany(''); setPassword(''); setConfirmPassword('');
      }
    } catch (err: any) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{maxWidth:980,margin:'40px auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,alignItems:'stretch'}}>
      {/* Left: image / artwork */}
      <div style={{background:'linear-gradient(180deg,#0f1724, transparent)',borderRadius:12,overflow:'hidden',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src="/images/chart1.svg" alt="illustration" style={{width:'90%',height:'90%',objectFit:'contain'}} />
      </div>

      {/* Right: form */}
      <div style={{padding:28,background:'rgba(255,255,255,0.02)',borderRadius:12}}>
        <h2 style={{margin:0,marginBottom:8}}>Create account</h2>
        <p style={{marginTop:0,opacity:0.8}}>Join and start exploring financial dashboards.</p>

        <form onSubmit={handleSubmit} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginTop:12}}>
          <input value={firstName} onChange={e=>setFirstName(e.target.value)} placeholder="First name" required style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit'}} />
          <input value={lastName} onChange={e=>setLastName(e.target.value)} placeholder="Last name" required style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit'}} />

          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit',gridColumn:'1 / -1'}} />

          <input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company (optional)" style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit',gridColumn:'1 / -1'}} />

          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit'}} />
          <input value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Confirm password" type="password" required style={{padding:12,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit'}} />

          <div style={{gridColumn:'1 / -1',display:'flex',flexDirection:'column',gap:8,marginTop:6}}>
            {error && <div style={{color:'#ff6b6b'}}>{error}</div>}
            {success && <div style={{color:'#6bff9a'}}>{success}</div>}
            <button className="btn-innov" type="submit" disabled={loading} style={{padding:12,borderRadius:8}}>{loading ? 'Creating...' : 'Create account'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
