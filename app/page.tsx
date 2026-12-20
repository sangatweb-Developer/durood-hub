import {totals,leaders,photos,photoUrl,fmt,groupName} from '../lib/data';
export default function Page(){
 const pct=(totals.grand/totals.target*100);
 const remaining=totals.target-totals.grand;
 const stars=Math.floor(totals.grand/1000);
 return(<div>
 <section className="hero">
  <img src={photoUrl(photos[0].file,1600)} alt="خانہ کعبہ، مسجد الحرام رات کے وقت"/>
  <figcaption style={{color:'#e8dcae'}}>تصویر: {photos[0].author} — {photos[0].license} — <a style={{color:'#E8CF7A'}} href={photos[0].source}>ماخذ</a></figcaption>
  <div className="ar">إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا</div>
  <p>سورۃ الاحزاب، آیت 56 — متن کا ماخذ: Tanzil / Quran.com (تفصیل قرآن صفحے پر)</p>
  <h2>میٹھا میٹھا ہے میرے محمد کا نام</h2>
  <p>{groupName}</p>
  <p>فرض نماز ادا کریں اور ہر نماز کے بعد کم از کم <b>313</b> مرتبہ درود شریف پڑھیں۔</p>
  <a className="btn" href="/tasbeeh">ابھی درود پڑھیں</a>
  <a className="btn btn2" href="/how-it-works">آج کی رپورٹ کیسے بھیجیں</a>
  <a className="btn btn2" href="/live">مکہ و مدینہ لائیو</a>
 </section>

 <section className="card"><h2>اجتماعی مجموعہ</h2>
  <div className="grid grid2">
   <div className="stat">آج<b>{fmt(totals.today)}</b></div>
   <div className="stat">اس مہینے<b>{fmt(totals.month)}</b></div>
   <div className="stat">کل مجموعہ<b>{fmt(totals.grand)}</b></div>
   <div className="stat">ہدف میلاد النبی ﷺ تک<b>3,000,000,000</b>تقریباً 3 ارب</div>
  </div>
  <p>ہدف کی طرف پیش رفت: <span dir="ltr">{pct.toFixed(3)}%</span> — باقی: <span dir="ltr">{fmt(remaining)}</span></p>
  <div className="bar"><i style={{width:Math.max(pct,0.6)+'%'}}/></div>
  <p className="notice">سچی بات: یہ ہدف بہت بڑا ہے۔ موجودہ رفتار سے یہ خود بخود پورا نہیں ہوگا؛ اس کے لیے بہت زیادہ احباب کو روزانہ باقاعدگی سے شامل ہونا ہوگا۔ ہم عدد بڑھا کر نہیں دکھاتے — جو درج ہوا، وہی دکھاتے ہیں۔ اللہ پاک نیت اور کوشش قبول فرمائے۔</p>
 </section>

 <section className="card"><h2>طریقہ کار — چار قدم</h2>
  <div className="grid grid2">
   <div className="stat"><b>1</b>فرض نماز ادا کریں</div>
   <div className="stat"><b>2</b>ہر نماز کے بعد کم از کم 313 درود شریف پڑھیں</div>
   <div className="stat"><b>3</b>اپنی گنتی گروپ میں بھیجیں</div>
   <div className="stat"><b>4</b>رات کو مجموعہ اور دعا کے ساتھ رپورٹ دیکھیں</div>
  </div>
  <p><a className="btn" href="/how-it-works">مکمل طریقہ پڑھیں</a></p>
 </section>

 <section className="card"><h2>ہر نماز کے بعد درود شریف</h2>
  {['فجر','ظہر','عصر','مغرب','عشاء'].map(p=><span key={p} className="chip">{p} کے بعد کم از کم 313</span>)}
  <p>نماز دین کی بنیاد ہے؛ درود شریف اس کے بعد محبت اور حاضری کا ذریعہ ہے۔ اپنے شہر کے اوقات دیکھیں اور مقامی مسجد سے تصدیق بھی کریں۔</p>
  <a className="btn" href="/prayer">نماز کے اوقات — بلوچستان</a>
  <a className="btn btn2" href="/calendar">ہجری کیلنڈر</a>
 </section>

 <section className="card"><h2>نمایاں احباب</h2>
  <table><thead><tr><th>نام / آخری چار ہندسے</th><th>مجموعہ</th></tr></thead>
  <tbody>{leaders.map(([n,c])=><tr key={n}><td>{n}</td><td dir="ltr" style={{textAlign:'left'}}>{fmt(c)}</td></tr>)}</tbody></table>
  <p>مکمل موبائل نمبر کبھی نہیں دکھایا جاتا — صرف آخری چار ہندسے۔ اللہ پاک سب کی حاضری قبول فرمائے اور سب کے لیے آسانیاں فرمائے۔ آمین</p>
  <a className="btn btn2" href="/leaderboard">مکمل فہرست</a>
 </section>

 <section className="card" style={{background:'linear-gradient(180deg,#07130D,#0F2419)',color:'#F2EBD3'}}><h2 style={{color:'#E8CF7A'}}>نور وال</h2>
  <p>ہر 1,000 درود شریف ایک روشن ستارہ ہے۔ اب تک <span dir="ltr">{fmt(stars)}</span> ستارے روشن ہوئے۔</p>
  <p style={{color:'#E8CF7A',fontSize:26,lineHeight:1.6,wordBreak:'break-all'}}>{'✦ '.repeat(90)}</p>
 </section>

 <section className="card"><h2>آج کے لیے</h2>
  <div className="grid grid2">
   <div><h3>درود شریف کا صیغہ</h3><p className="ar">اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ</p><a href="/formats">تمام صیغے</a></div>
   <div><h3>فضائل</h3><p>حوالے اور عالم کی جانچ کی حالت کے ساتھ۔</p><a href="/fazail">فضائل پڑھیں</a></div>
   <div><h3>قرآن مجید</h3><p>مستند ماخذ سے پڑھیں؛ متن ہاتھ سے نہیں لکھا جاتا۔</p><a href="/quran">قرآن صفحہ</a></div>
   <div><h3>تصاویر</h3><p>اصل تصاویر، عکاس اور لائسنس کے ساتھ۔</p><a href="/gallery">گیلری</a></div>
  </div>
 </section>

 <section className="card"><h2>اکثر پوچھے گئے سوالات</h2>
  <details><summary>روزانہ کم از کم کتنا پڑھوں؟</summary><p>ہر نماز کے بعد کم از کم 313 مرتبہ؛ اس سے زیادہ جتنا ہو سکے۔</p></details>
  <details><summary>گنتی کہاں بھیجوں؟</summary><p>واٹس ایپ گروپ میں اپنی گنتی بھیجیں؛ رات کو مجموعہ بنتا ہے۔ تفصیل طریقہ کار صفحے پر ہے۔</p></details>
  <details><summary>کیا میرا نمبر سب کو دکھے گا؟</summary><p>نہیں۔ صرف نام یا آخری چار ہندسے دکھائے جاتے ہیں۔</p></details>
  <p><a href="/faq">تمام سوالات</a></p>
 </section>
 </div>)}
