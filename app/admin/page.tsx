import {connected} from '../../lib/data';
export default function Page(){return(<div className="card"><h2>ایڈمن پینل</h2>
<p className="notice">ابھی جڑا ہوا نہیں ہے۔ ڈیٹا بیس اور لاگ ان جڑنے کے بعد یہ پینل پاس ورڈ اور دو مرحلہ تصدیق کے ساتھ کھلے گا۔ کوئی جعلی لاگ ان نہیں بنایا گیا۔</p>
<p>{Object.entries(connected).map(([k,v])=><span key={k} className="chip">{k}: {v?'جڑا ہوا ہے':'ابھی جڑا ہوا نہیں ہے'}</span>)}</p>
<p><a className="btn btn2" href="/admin/users">صارفین</a><a className="btn btn2" href="/admin/entries">اندراجات</a><a className="btn btn2" href="/admin/content">مواد</a><a className="btn btn2" href="/admin/reports">رپورٹیں</a><a className="btn btn2" href="/admin/health">صحت کی جانچ</a><a className="btn btn2" href="/admin/plan-limits">پلان اور حدود</a><a className="btn btn2" href="/admin/backups">بیک اپ</a><a className="btn btn2" href="/admin/logs">لاگ</a><a className="btn btn2" href="/admin/settings">ترتیبات</a><a className="btn btn2" href="/admin/connections">کنکشن</a><a className="btn btn2" href="/admin/whatsapp">واٹس ایپ</a></p>
<p>حالت جانچنے کے لیے <a href="/api/health">/api/health</a> کھولیں۔</p></div>)}
