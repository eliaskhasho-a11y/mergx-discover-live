import Nav from '@/components/Nav'
import { useEffect, useRef, useState } from 'react'
import Chart from 'chart.js/auto'
import { db } from '@/lib/firebase'
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore'

type TrendItem = { name:string; series:number[]; change:number; state:'up'|'down'|'flat'; insight?:string }

function Spark({series}:{series:number[]}){
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const ctx = ref.current?.getContext('2d'); if(!ctx) return;
    const chart = new Chart(ctx,{type:'line', data:{labels:['V1','V2'], datasets:[{data:series, tension:.35}]}, options:{plugins:{legend:{display:false}}, elements:{point:{radius:2}}, scales:{x:{display:false},y:{display:false}}}});
    return ()=> chart.destroy();
  },[series]);
  return <canvas height={70} ref={ref} />
}

export default function Discover(){
  const [items,setItems] = useState<TrendItem[]>([]);
  useEffect(()=>{
    const unsub = onSnapshot(collection(db,'trends'), snap=>{
      const arr:TrendItem[] = []
      snap.forEach(d=> arr.push(d.data() as any))
      arr.sort((a,b)=> (b.change||0)-(a.change||0))
      setItems(arr)
      const need = arr.filter(x=>!x.insight)
      if(need.length){
        fetch('/api/ai',{method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ items: need })})
          .then(r=>r.json()).then(async (j)=>{
            const insights = j.insights || {}
            await Promise.all(Object.entries(insights).map(async ([name, insight])=>{
              const target = snap.docs.find(d=> (d.data() as any).name===name)
              if(target){ await updateDoc(doc(db,'trends', target.id), { insight }) }
            }))
          }).catch(()=>{})
      }
    })
    return ()=>unsub()
  },[])
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Discover Trends (Realtime)</h2>
        <div className="grid">
          {items.map((d,idx)=>{
            const badge = d.state==='up'?'badge up':(d.state==='down'?'badge down':'badge flat');
            const txt = d.state==='up'?`📈 +${(d.change||0).toFixed(0)}%`:(d.state==='down'?`📉 ${(d.change||0).toFixed(0)}%`:`▫ ${(d.change||0).toFixed(0)}%`);
            return (
              <div key={d.name} className="trendcard">
                <div className="trendhead">
                  <div><strong>#{idx+1} {d.name}</strong></div>
                  <div className={badge}>{txt}</div>
                </div>
                <Spark series={d.series||[0,0]} />
                <div style={{fontSize:13,color:'var(--muted)'}}>
                  <strong>AI Insight:</strong> {d.insight || 'Analyserar...'}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
