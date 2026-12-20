import {totals,leaders} from '../lib/data';
export default function Page(){return(<div>
<div className="card text-center"><h2>کل مجموعہ</h2><div className="text-5xl font-bold text-emerald2" dir="ltr">{totals.grand.toLocaleString()}</div>
<p>آج: {totals.today.toLocaleString()} | اس مہینے: {totals.month.toLocaleString()} | ہدف میلاد النبی ﷺ تک: 3 ارب</p>
<p>ہر نماز کے بعد کم از کم 313 مرتبہ درود شریف پڑھیں۔ فرض نماز ادا کریں اور ہر نماز کے بعد درود شریف پڑھیں۔</p></div>
<div className="card"><h2>نمایاں احباب</h2>{leaders.map(([n,c])=><p key={String(n)}>{n} — {Number(c).toLocaleString()}</p>)}
<p>اللہ پاک سب کی حاضری قبول فرمائے۔ آمین</p></div>
<div className="card"><h2>نور وال</h2><p>ہر 1,000 درود شریف ایک روشن ستارہ ہے۔ اب تک {(totals.grand/1000).toFixed(0)} ستارے۔</p><p>{'✦'.repeat(40)}</p></div>
</div>)}
