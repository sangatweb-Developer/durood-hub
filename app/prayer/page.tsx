'use client';import {useState,useEffect} from 'react';import {cities} from '../../lib/data';
export default function Page(){const[city,setCity]=useState('کوئٹہ');const[t,setT]=useState<any>(null);
useEffect(()=>{const[la,lo]=cities[city];fetch(`https://api.aladhan.com/v1/timings?latitude=${la}&longitude=${lo}&method=1&school=1`).then(r=>r.json()).then(j=>setT(j.data.timings)).catch(()=>setT(null))},[city]);
return(<div className="card"><h2>بلوچستان — نماز کے اوقات</h2>
<select value={city} onChange={e=>setCity(e.target.value)} className="border rounded-xl p-2 w-full">{Object.keys(cities).map(c=><option key={c}>{c}</option>)}</select>
{t?<div>{[['فجر',t.Fajr],['طلوع',t.Sunrise],['ظہر',t.Dhuhr],['عصر',t.Asr],['مغرب',t.Maghrib],['عشاء',t.Isha]].map(([n,v])=><p key={n}>{n}: <b>{v}</b></p>)}</div>:<p>لوڈ ہو رہا ہے...</p>}
<p>اوقات حسابی ہیں، مقامی مسجد سے تصدیق کریں۔</p></div>)}
