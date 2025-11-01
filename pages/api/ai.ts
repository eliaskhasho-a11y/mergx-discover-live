import type { NextApiRequest, NextApiResponse } from 'next'
 type Item = { name:string; change:number; state:'up'|'down'|'flat' }
export default async function handler(req:NextApiRequest, res:NextApiResponse){
  const { items } = req.body as { items: Item[] }
  const insights: Record<string,string> = {}
  for(const it of (items||[])){
    const abs = Math.abs(it.change||0);
    if(it.state==='up'){
      insights[it.name] = abs>35 ? `${it.name} accelererar kraftigt (>35%). Möjlig orsak: kampanj + ny distribution.` :
                       abs>20 ? `${it.name} växer stabilt (${abs.toFixed(0)}%). Skala annonser och säkerställ lager.` :
                                `${it.name} trendar upp. Fortsätt kampanj, testa bundling.`;
    }else if(it.state==='down'){
      insights[it.name] = abs>14 ? `${it.name} tappar (${abs.toFixed(0)}%). Kolla prispress/säsong; överväg bundle eller prisjustering.` :
                                   `${it.name} faller något. Granska hyllplacering, content och social proof.`;
    }else{
      insights[it.name] = `${it.name} är stabil. Testa micro-kampanj eller ny produktvinkel.`;
    }
  }
  return res.status(200).json({ insights });
}
