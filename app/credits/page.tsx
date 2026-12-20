import {photos} from '../../lib/data';
export default function Page(){return(<div className="card"><h2>تصاویر کے حقوق اور ماخذ</h2>
<p>ہر تصویر Wikimedia Commons سے لی گئی ہے۔ CC BY / CC BY-SA تصاویر میں عکاس کا نام اور لائسنس دینا شرط ہے، اس لیے نیچے سب درج ہے۔ جس تصویر کا لائسنس ثابت نہ ہو، وہ نہیں لگائی جاتی۔</p>
<table><thead><tr><th>تصویر</th><th>عکاس</th><th>لائسنس</th><th>ماخذ</th></tr></thead>
<tbody>{photos.map(p=><tr key={p.file}><td>{p.title}</td><td>{p.author}</td><td>{p.license}</td><td><a href={p.source}>لنک</a></td></tr>)}</tbody></table>
<p>نماز کے اوقات: Aladhan API (کراچی طریقہ، حنفی عصر)۔ قرآنی متن: Tanzil.net / Quran.com۔</p></div>)}
