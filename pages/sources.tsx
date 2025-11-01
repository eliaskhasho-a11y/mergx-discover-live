import Nav from '@/components/Nav'
import { useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, doc, setDoc } from 'firebase/firestore'

function computeChange(a:number,b:number){ if(a===0) return b>0?100:0; return ((b-a)/a)*100; }
function classify(change:number){ return change>15?'up':(change<-10?'down':'flat'); }

export default function Sources(){
  const [csv,setCsv] = useState<File|null>(null);
  const [busy,setBusy] = useState(false);
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Datakällor → Firestore (live)</h2>
        <div className="panel">
          <h3>CSV → trends (Firestore)</h3>
          <p>Format: <code>Produkt,Vecka1,Vecka2</code></p>
          <input type="file" accept=".csv" onChange={e=> setCsv(e.target.files?.[0]||null)} />
          <button className="btn" disabled={busy} onClick={async ()=>{
            if(!csv) return alert('Välj en CSV');
            setBusy(true);
            const text = await csv.text();
            const lines = text.split(/\r?\n/).filter(Boolean);
            const rows = lines.slice(1).map(l=> l.split(',').map(s=> s.trim()));
            const col = collection(db,'trends');
            for(const r of rows){
              const [name,a,b] = r;
              const aNum = Number(a||0), bNum = Number(b||0);
              const change = computeChange(aNum,bNum);
              const state = classify(change);
              await setDoc(doc(col, name), { name, series:[aNum,bNum], change, state }, { merge:true });
            }
            setBusy(false);
            alert('Importerad till Firestore. Öppna Discover för att se live.');
          }}>Importera & skriv till Firestore</button>
        </div>
      </div>
    </>
  )
}
