import {leaders,totals,fmt} from '../../lib/data';
export default function Page(){return(<div className="card"><h2>نمایاں احباب</h2>
<p>کل مجموعہ: <span dir="ltr">{fmt(totals.grand)}</span> · آج: <span dir="ltr">{fmt(totals.today)}</span></p>
<table><thead><tr><th>درجہ</th><th>نام / آخری چار ہندسے</th><th>مجموعہ</th></tr></thead>
<tbody>{leaders.map(([n,c],i)=><tr key={n}><td>{i+1}</td><td>{n}</td><td dir="ltr" style={{textAlign:'left'}}>{fmt(c)}</td></tr>)}</tbody></table>
<p>مکمل موبائل نمبر کبھی شائع نہیں کیا جاتا۔ اللہ پاک سب کی حاضری قبول فرمائے، سب کے رزق، صحت اور ایمان میں برکت فرمائے۔ آمین</p>
<p className="notice">یہ فہرست گروپ سے موصول شدہ گنتی پر مبنی ہے۔ ڈیٹا بیس جڑنے کے بعد روزانہ خودکار تازہ ہوگی — ابھی جڑا ہوا نہیں ہے۔</p></div>)}
