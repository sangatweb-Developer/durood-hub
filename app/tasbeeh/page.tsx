'use client';import {useState,useEffect} from 'react';
export default function Page(){const[n,setN]=useState(0);const[goal,setGoal]=useState(313);
useEffect(()=>{setN(+(localStorage.getItem('tasbeeh')||0))},[]);
function tap(){const v=n+1;setN(v);localStorage.setItem('tasbeeh',String(v));if(navigator.vibrate)navigator.vibrate(v%goal===0?[80,40,80]:15)}
return(<div className="card text-center"><h2>ڈیجیٹل تسبیح</h2>
<select value={goal} onChange={e=>setGoal(+e.target.value)} className="border rounded-xl p-2"><option value={313}>درود 313</option><option value={100}>درود 100</option><option value={1000}>درود 1000</option><option value={33}>سبحان اللہ 33</option></select>
<p className="ar">اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ</p>
<button onClick={tap} className="w-48 h-48 rounded-full bg-gold text-4xl">{n}</button>
<p>ہدف: {goal} | راؤنڈ: {Math.floor(n/goal)}</p>
<button onClick={()=>{if(confirm('دوبارہ شروع کریں؟')){setN(0);localStorage.setItem('tasbeeh','0')}}} className="bg-gold rounded-full px-5">دوبارہ شروع</button></div>)}
