import Nav from '@/components/Nav'
export default function Home(){
  return (
    <>
      <Nav />
      <div className="container">
        <div className="panel">
          <h1>MergX Discover Live (V4)</h1>
          <p>Realtime Firestore + AI-insikter. Gå till <a className="btn" href="/discover" style={{display:'inline-block',marginLeft:8}}>Discover</a></p>
          <p style={{color:'var(--muted)'}}>CSV under Datakällor skriver direkt till Firestore. Discover lyssnar live.</p>
        </div>
      </div>
    </>
  )
}
