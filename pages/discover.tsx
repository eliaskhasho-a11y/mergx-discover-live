
import Nav from '../components/Nav'
import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, onSnapshot } from 'firebase/firestore'

type Trend = { name:string; series:number[]; change:number; state:'up'|'down'|'flat'; insight?:string }

export default function Discover(){
  const [items,setItems] = useState<Trend[]>([])
  useEffect(()=>{
    const unsub = onSnapshot(collection(db,'trends'), snap=>{
      const arr:Trend[] = []
      snap.forEach(d=> arr.push(d.data() as Trend))
      arr.sort((a,b)=> (b.change||0)-(a.change||0))
      setItems(arr)
    }); return ()=>unsub()
  },[])

  return (
    <div className='layout'>
      <Nav />
      <div className='topbar'><div><strong>Discover Trends</strong></div><div style={{opacity:.7}}>Live</div></div>
      <div className='container'>
        <div className='row'>
          {items.map(d=>{ const badge=d.state==='up'?'badge up':(d.state==='down'?'badge down':'badge flat'); const txt=d.state==='up'?`+${(d.change||0).toFixed(0)}%`:`${(d.change||0).toFixed(0)}%`; return (<div key={d.name} className='card'><div className='trend'><div className='trendname'>{d.name}</div><div className={badge}>{txt}</div></div><div style={{opacity:.7,fontSize:13,marginTop:8}}>Series: {(d.series||[]).join(' → ')}</div><div style={{opacity:.85,fontSize:13,marginTop:8}}><b>AI Insight:</b> {d.insight||'—'}</div></div>) })}
        </div>
      </div>
    </div>
  )
}
