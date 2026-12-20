'use client';import {useState} from 'react';
export default function Page(){const[assets,setAssets]=useState('');const[debts,setDebts]=useState('');
const net=Math.max(0,(parseFloat(assets)||0)-(parseFloat(debts)||0));const zakat=net*0.025;
return(<div><div className="card"><h2>اوزار</h2><h3>زکوٰۃ کیلکولیٹر</h3>
<label>کل قابلِ زکوٰۃ مال (روپے)<input value={assets} onChange={e=>setAssets(e.target.value)} inputMode="decimal" placeholder="مثلاً 500000" style={{display:'block',width:'100%',padding:12,borderRadius:14,border:'1px solid #d9c98a',margin:'6px 0 14px'}}/></label>
<label>قرض اور واجبات (روپے)<input value={debts} onChange={e=>setDebts(e.target.value)} inputMode="decimal" placeholder="مثلاً 50000" style={{display:'block',width:'100%',padding:12,borderRadius:14,border:'1px solid #d9c98a',margin:'6px 0 14px'}}/></label>
<p>خالص مال: <b dir="ltr">{net.toLocaleString('en-US')}</b> روپے</p>
<p>زکوٰۃ (2.5٪): <b dir="ltr">{zakat.toLocaleString('en-US')}</b> روپے</p>
<p className="notice">یہ صرف حساب کی مدد ہے۔ نصاب کی موجودہ قیمت اور اپنے مال کی تفصیل کسی مستند عالم سے ضرور تصدیق کریں۔</p></div>
<div className="card"><h3>دیگر اوزار</h3>
<p><a href="/tasbeeh">ڈیجیٹل تسبیح</a> · <a href="/prayer">نماز کے اوقات و قبلہ</a> · <a href="/calendar">ہجری کیلنڈر</a></p></div></div>)}
