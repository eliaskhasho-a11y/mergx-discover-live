
import Nav from '../components/Nav'
import { useEffect, useRef, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, onSnapshot } from 'firebase/firestore'
import Chart from 'chart.js/auto'

type Trend = { name:string; series:number[]; change:number; state:'up'|'down'|'flat' }

export default function Home(){
  const [items,setItems] = useState<Trend[]>([])
  const chartRef = useRef<HTMLCanvasElement>(null)

  useEffect(()=>{
    const unsub = onSnapshot(collection(db,'trends'), snap=>{
      const arr:Trend[] = []
      snap.forEach(d=> arr.push(d.data() as Trend))
      arr.sort((a,b)=> (b.change||0)-(a.change||0))
      setItems(arr)
    }); return ()=>unsub()
  },[])

  useEffect(()=>{
    if(!chartRef.current) return
    const ctx = chartRef.current.getContext('2d'); if(!ctx) return
    const top = items.slice(0,5)
    const chart = new Chart(ctx, { type:'bar', data:{ labels: top.map(t=>t.name), datasets:[{ data: top.map(t=>t.change) }] }, options:{ plugins:{legend:{display:false}}, scales:{ x:{ ticks:{color:'#cbd5e1'}}, y:{ ticks:{color:'#cbd5e1'} } } } })
    return ()=> chart.destroy()
  },[items])

  const up = items.filter(i=>i.state==='up').length
  const down = items.filter(i=>i.state==='down').length
  const flat = items.filter(i=>i.state==='flat').length

  return (
    <div className='layout'>
      <Nav />
      <div className='topbar'><div><strong>Dashboard</strong></div><div style={{opacity:.7}}>Realtime · Firestore</div></div>
      <div className='container'>
        <div className='row'>
          <div className='card'><div className='kpi'>Totalt antal trender</div><div style={{fontSize:28,fontWeight:800}}>{items.length}</div></div>
          <div className='card'><div className='kpi'>Uppåt</div><div className='badge up'>{up}</div></div>
          <div className='card'><div className='kpi'>Nedåt / Stabil</div><div className='badge down' style={{marginRight:8}}>{down}</div><div className='badge flat'>{flat}</div></div>
        </div>
        <div className='card' style={{marginTop:14}}><h3 style={{marginTop:0}}>Topp 5 – % förändring</h3><canvas ref={chartRef} height={120} /></div>
        <div className='card' style={{marginTop:14}}>
          <h3 style={{marginTop:0}}>Live-lista</h3>
          <div className='list'><div style={{opacity:.7}}>Produkt</div><div style={{opacity:.7}}>Trend</div><div style={{opacity:.7}}>Serie</div></div>
          {items.map(t=>{ const badge = t.state==='up'?'badge up':(t.state==='down'?'badge down':'badge flat'); const txt = t.state==='up'?`+${(t.change||0).toFixed(0)}%`:`${(t.change||0).toFixed(0)}%`; return (<div className='list' key={t.name} style={{marginTop:8}}><div className='trend'><span className='trendname'>{t.name}</span></div><div><span className={badge}>{txt}</span></div><div>{(t.series||[]).join(' → ')}</div></div>) })}
        </div>
        <div className='footer'>MergX Discover • Realtime Firestore • Next.js</div>
      </div>
    </div>
  )
}
