import {connected} from '../../../lib/data';
export default function Page(){return(<div className="card"><h2>کنکشن</h2>
{Object.entries(connected).map(([k,v])=><p key={k}>{k}: {v?'جڑا ہوا ہے':'ابھی جڑا ہوا نہیں ہے'}</p>)}
<p>چابیاں ورسل Settings → Environment Variables میں خود ڈالیں، چیٹ میں نہیں۔</p></div>)}
