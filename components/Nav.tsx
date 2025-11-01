import Link from 'next/link'
import { useEffect, useState } from 'react'
export default function Nav(){
  const [dark,setDark]=useState(false);
  useEffect(()=>{ const d=localStorage.getItem('mergx_theme')==='dark'; setDark(d); document.documentElement.setAttribute('data-theme', d?'dark':'light'); },[]);
  const toggle=()=>{ const d=!dark; setDark(d); localStorage.setItem('mergx_theme', d?'dark':'light'); document.documentElement.setAttribute('data-theme', d?'dark':'light'); };
  return (
    <div className="nav">
      <div className="navinner container">
        <strong>MergX <span style={{opacity:.6}}>Discover</span> <span style={{opacity:.5,fontSize:12}}>V4</span></strong>
        <Link href="/" className="btn ghost">Home</Link>
        <Link href="/discover" className="btn ghost">Discover Trends</Link>
        <Link href="/sources" className="btn ghost">Datakällor</Link>
        <div className="spacer" />
        <button className="btn ghost" onClick={toggle}>{dark?'☀️':'🌙'}</button>
        <button className="btn" onClick={()=>{ if((window as any).deferredPrompt){ (window as any).deferredPrompt.prompt(); } else alert('Använd webbläsarmeny > Lägg till på hemskärmen'); }}>Installera</button>
      </div>
    </div>
  )
}
