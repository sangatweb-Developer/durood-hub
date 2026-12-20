import {totals,fmt} from '../../lib/data';
export default function Page(){const pct=(totals.grand/totals.target*100);
return(<div>
<div className="card"><h2>مہمات</h2><h3>میلاد النبی ﷺ تک تقریباً 3 ارب درود شریف</h3>
<p>اب تک: <span dir="ltr">{fmt(totals.grand)}</span> · ہدف: <span dir="ltr">{fmt(totals.target)}</span> · پیش رفت: <span dir="ltr">{pct.toFixed(3)}%</span></p>
<div className="bar"><i style={{width:Math.max(pct,0.6)+'%'}}/></div>
<p className="notice">سچی بات: یہ ہدف موجودہ رفتار سے پورا نہیں ہوگا۔ اس کے لیے بہت زیادہ احباب کی روزانہ باقاعدگی چاہیے۔ ہر فرد کم از کم 313 فی نماز سے شروع کرے۔</p></div>
<div className="card"><h3>روزانہ 313 کی مہم</h3><p>ہر نماز کے بعد کم از کم 313۔ پانچ نمازوں میں یہ روزانہ 1,565 بنتے ہیں۔</p></div>
<div className="card"><h3>جمعہ کی خاص حاضری</h3><p>جمعہ کے دن درود شریف کی کثرت کریں اور اپنی گنتی بھیجیں۔</p></div>
<div className="card"><h3>ختمِ درود اور ایصالِ ثواب</h3><p>اجتماعی ختم اور مرحومین کے لیے ایصالِ ثواب۔</p><a className="btn" href="/khatm">ختمِ درود</a></div>
</div>)}
