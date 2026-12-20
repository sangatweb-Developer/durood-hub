import {photos,photoUrl} from '../../lib/data';
export default function Page(){return(<div><div className="card"><h2>تصاویر</h2>
<p>تمام تصاویر اصل ہیں، مصنوعی ذہانت سے بنی ہوئی نہیں۔ ہر تصویر کے نیچے عکاس، لائسنس اور ماخذ دیا گیا ہے۔ کسی مقدس شخصیت کی تصویر کہیں نہیں لگائی جاتی۔</p></div>
<div className="grid grid2">{photos.map(p=><figure key={p.file} className="card">
<img src={photoUrl(p.file,1000)} alt={p.title+' — '+p.en} loading="lazy"/>
<figcaption><b>{p.title}</b><br/><span className="en">{p.en}</span><br/>عکاس: {p.author} · لائسنس: {p.license} · <a href={p.source}>Wikimedia Commons ماخذ</a></figcaption>
</figure>)}</div>
<div className="card"><p>مکمل فہرست اور شرائط: <a href="/credits">تصاویر کے حقوق</a></p></div></div>)}
