export default function Page(){
 const now=new Date();
 let hijri=''; try{hijri=new Intl.DateTimeFormat('ur-PK-u-ca-islamic',{dateStyle:'full'}).format(now)}catch(e){}
 const events=['جمعہ','پیر و جمعرات کا روزہ','ایامِ بیض','شبِ معراج','شبِ برات','رمضان المبارک','عید','حج','محرم','ربیع الاول','میلاد النبی ﷺ'];
 return(<div className="card"><h2>ہجری کیلنڈر</h2><p>{hijri} ھ</p>
 <p>میلاد النبی ﷺ کی الٹی گنتی چاند پر منحصر ہے۔</p>
 {events.map(e=><p key={e}>{e} <a href={`data:text/calendar,BEGIN:VCALENDAR%0AVERSION:2.0%0ABEGIN:VEVENT%0ASUMMARY:${encodeURIComponent(e)}%0AEND:VEVENT%0AEND:VCALENDAR`} download="event.ics">کیلنڈر میں شامل کریں</a></p>)}
 <p>ایونٹ ڈیٹا بیس جڑنے کے بعد ایڈمن سے شامل ہوں گے۔ ابھی جڑا ہوا نہیں ہے۔</p></div>)}
