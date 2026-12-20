import {totals,leaders,fmt} from '../../lib/data';
export default function Page(){return(<div className="card"><h2>عوامی اعداد و شمار</h2>
<div className="grid grid2">
<div className="stat">آج<b>{fmt(totals.today)}</b></div>
<div className="stat">اس مہینے<b>{fmt(totals.month)}</b></div>
<div className="stat">کل مجموعہ<b>{fmt(totals.grand)}</b></div>
<div className="stat">نور وال ستارے<b>{fmt(Math.floor(totals.grand/1000))}</b></div>
</div>
<p>ہدف: <span dir="ltr">{fmt(totals.target)}</span> · باقی: <span dir="ltr">{fmt(totals.target-totals.grand)}</span> · پیش رفت: <span dir="ltr">{(totals.grand/totals.target*100).toFixed(3)}%</span></p>
<p>نمایاں احباب کی تعداد اس فہرست میں: {leaders.length}۔ مکمل نمبر کبھی شائع نہیں ہوتا۔</p>
<p className="notice">اعداد گروپ سے موصول شدہ رپورٹوں پر مبنی ہیں۔ ڈیٹا بیس جڑنے کے بعد یہ صفحہ خودکار تازہ ہوگا — ابھی جڑا ہوا نہیں ہے۔</p></div>)}
