export const totals={grand:7560225,today:6652,month:2024517,target:3000000000};
export const leaders:[string,number][]=[['...4152',990000],['...1584',983100],['...8950',971000],['ذوالفقار طارقی',551957],['...1883',398635],['...6670',327652]];
export const groupName='میٹھا میٹھا ہے میرے محمد کا نام، جن پہ لاکھوں کروڑوں درود و سلام، میرا عشق درود و سلام';
export const cities:Record<string,[number,number]>={کوئٹہ:[30.18,66.99],گوادر:[25.12,62.32],تربت:[26,63.05],خضدار:[27.8,66.61],سبی:[29.54,67.88],ژوب:[31.34,69.45],لورالائی:[30.37,68.6],چمن:[30.92,66.45],نوشکی:[29.55,66.02],پنجگور:[26.97,64.1],حب:[25.03,66.88],مستونگ:[29.8,66.85],قلات:[29.02,66.59],'ڈیرہ مراد جمالی':[28.55,68.22],خاران:[28.58,65.42],دالبندین:[28.89,64.4],پسنی:[25.26,63.47],اوڑماڑہ:[25.21,64.63],کوہلو:[29.87,69.25],بارکھان:[29.9,69.52],'استا محمد':[28.17,68.04],جعفرآباد:[28.55,68.4],نصیرآباد:[28.4,67.9],لسبیلہ:[26.23,66.62]};
export const connected={database:!!process.env.NEXT_PUBLIC_SUPABASE_URL,auth:!!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,whatsapp:!!process.env.WHATSAPP_TOKEN,ai:!!(process.env.GEMINI_API_KEY||process.env.GROQ_API_KEY),email:!!process.env.RESEND_API_KEY,storage:!!process.env.NEXT_PUBLIC_SUPABASE_URL,cron:false};
export const photos=[
 {title:'خانہ کعبہ رات کے وقت',en:'The Kaaba at night, Masjid al-Haram',file:'Holy_Kaaba.jpg',author:'MohmmadRjab',license:'CC0 1.0',source:'https://commons.wikimedia.org/wiki/File:Holy_Kaaba.jpg'},
 {title:'گنبدِ خضرا، مسجد نبوی ﷺ',en:'Green Dome, Masjid an-Nabawi',file:"Wide_shot_of_the_Green_Dome_at_The_Prophet's_Mosque_(Al_Masjid-e-Nabawi).jpg",author:'TheHadiRahim',license:'CC0 1.0',source:"https://commons.wikimedia.org/wiki/File:Wide_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_(Al_Masjid-e-Nabawi).jpg"},
 {title:'مسجد نبوی ﷺ',en:'Masjid an-Nabawi, Madinah',file:"Masjid_Nabawi_The_Prophet's_Mosque,_Madina.jpg",author:'Muhammad Mahdi Karim',license:'GFDL / Free Art License',source:"https://commons.wikimedia.org/wiki/File:Masjid_Nabawi_The_Prophet%27s_Mosque,_Madina.jpg"},
 {title:'فیصل مسجد، اسلام آباد',en:'Faisal Mosque, Islamabad',file:'Shah_Faisal_Masjid,_Islamabad.JPG',author:'Fraz.khalid1',license:'CC0 1.0',source:'https://commons.wikimedia.org/wiki/File:Shah_Faisal_Masjid,_Islamabad.JPG'},
 {title:'بادشاہی مسجد، لاہور',en:'Badshahi Mosque, Lahore',file:'Badshahi_Mosque_July_1_2005_pic26_by_Ali_Imran.jpg',author:'Ali Imran',license:'CC BY-SA 3.0',source:'https://commons.wikimedia.org/wiki/File:Badshahi_Mosque_July_1_2005_pic26_by_Ali_Imran.jpg'},
 {title:'خانہ کعبہ، مسجد الحرام',en:'Kaaba, Masjid al-Haram',file:'Kaaba_-Mecca_-Saudi_Arabia-1Aug2008.jpg',author:'deendotsg',license:'CC BY (attribution)',source:'https://commons.wikimedia.org/wiki/File:Kaaba_-Mecca_-Saudi_Arabia-1Aug2008.jpg'},
];
export const photoUrl=(f:string,w=1200)=>`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
export const fmt=(n:number)=>n.toLocaleString('en-US');
