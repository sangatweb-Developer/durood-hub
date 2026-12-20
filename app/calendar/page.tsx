export default function Page(){
 const now=new Date();const y=now.getFullYear(),m=now.getMonth();
 const days=new Date(y,m+1,0).getDate();
 const hijriFmt=new Intl.DateTimeFormat('ur-PK-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'});
 const todayHijri=hijriFmt.format(now);
 const events=['جمعہ','پیر اور جمعرات کا روزہ','ایامِ بیض (13، 14، 15)','شبِ معراج','شبِ برات','رمضان المبارک','عید الفطر','عید الاضحیٰ','حج','محرم الحرام','ربیع الاول','میلاد النبی ﷺ (12 ربیع الاول)'];
 return(<div>
 <div className="card"><h2>ہجری کیلنڈر</h2>
 <p>آج: <b>{todayHijri} ھ</b></p>
 <p>میلاد النبی ﷺ 12 ربیع الاول کو ہوتا ہے؛ حتمی تاریخ چاند دیکھنے پر منحصر ہے۔</p>
 <div className="grid" style={{gridTemplateColumns:'repeat(auto-fill,minmax(120px,1fr))'}}>
 {Array.from({length:days},(_,i)=>{const d=new Date(y,m,i+1);const isToday=i+1===now.getDate();
  return(<div key={i} className="stat" style={isToday?{border:'2px solid #C9A227'}:{}}>
  <b style={{fontSize:24}}>{i+1}</b>{hijriFmt.format(d)} ھ</div>)})}
 </div></div>
 <div className="card"><h2>اسلامی ایام</h2>
 {events.map(e=><p key={e}>{e} · <a href={'data:text/calendar;charset=utf-8,'+encodeURIComponent('BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:'+e+'\nEND:VEVENT\nEND:VCALENDAR')} download="event.ics">کیلنڈر فائل</a>
 {' '}· <a href={'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e)}>گوگل کیلنڈر</a></p>)}
 <p className="notice">ایونٹ ڈیٹا بیس جڑنے کے بعد ایڈمن سے شامل اور تبدیل ہوں گے — ابھی جڑا ہوا نہیں ہے۔ تاریخیں ام القریٰ حساب سے ہیں؛ چاند کی رویت سے ایک دن فرق ہو سکتا ہے۔</p></div>
 </div>)}
