/* ===== Basel Kareem portfolio — content database =====
   Edit this file to add / change / remove projects. No other file needs to change.
   media: {t:'img'|'vid', f:'file-slug', tag, cap:{ar,en}}  → media/img/<f>.webp (+ <f>-t.webp thumb)  |  media/vid/<f>.mp4 (+ media/img/<f>-poster.jpg)
   tag (gallery filter): ai | ad | product | info | brand | video | exp
   cat: branding | marketing | product | education | presentations | video | ai | other
*/
window.SITE = {
  url: "",                       // e.g. "https://baselkareem.com" (used for sharing/SEO)
  email: "", formEndpoint: "",   // contact form: set formEndpoint (e.g. Formspree URL) or email (opens mail app)
  social: { whatsapp: "", email: "", facebook: "", instagram: "", linkedin: "", youtube: "" } // full URLs; empty = hidden
};
window.CATS = {
  ai:{ar:"الذكاء الاصطناعي",en:"AI"}, branding:{ar:"الهوية البصرية",en:"Branding"}, marketing:{ar:"التسويق الرقمي",en:"Digital Marketing"},
  product:{ar:"تصميم المنتجات",en:"Product Visuals"}, education:{ar:"المشاريع التعليمية",en:"Educational Projects"},
  presentations:{ar:"العروض التقديمية",en:"Presentations"}, video:{ar:"صناعة الفيديو",en:"Video Production"}, other:{ar:"مشاريع متنوعة",en:"Other Projects"}
};
window.TAGS = { ai:{ar:"صور بالذكاء الاصطناعي",en:"AI images"}, ad:{ar:"تصاميم إعلانية",en:"Advertising"}, product:{ar:"تصوير منتجات",en:"Product visuals"},
  info:{ar:"إنفوغرافيك تعليمي",en:"Infographics"}, brand:{ar:"هوية بصرية",en:"Branding"}, video:{ar:"فيديو",en:"Video"}, exp:{ar:"تجارب إبداعية",en:"Experiments"} };
window.PROJECTS = [
 { id:"perfume-campaign", cat:"marketing", featured:true, thumb:"perfume-ad",
   title:{ar:"حملة عطر باسل كريم الإعلانية",en:"Basel Kreem Perfume Campaign"},
   desc:{ar:"غلاف فيسبوك وإعلان ترحيبي وفيديو ترويجي لعطر باسل كريم الفاخر، بنصوص عربية وشعار BK الذهبي على خلفية زرقاء داكنة.",
         en:"A Facebook cover, a welcome ad and a promo video for Basel Kreem luxury perfume, with Arabic copy and the golden BK mark on a deep-navy backdrop."},
   media:[{t:"img",f:"perfume-cover",tag:"ad",cap:{ar:"غلاف فيسبوك",en:"Facebook cover"}},{t:"img",f:"perfume-ad",tag:"ad",cap:{ar:"إعلان ترحيبي",en:"Welcome ad"}},{t:"vid",f:"perfume-video",tag:"video",cap:{ar:"فيديو ترويجي للعطر",en:"Perfume promo video"}}] },
 { id:"perfume-identity", cat:"branding", thumb:"perfume-identity",
   title:{ar:"هوية عطر باسل كريم الفاخرة",en:"Basel Kreem Perfume Identity"},
   desc:{ar:"لوحة هوية لعلامة العطر: زجاجة زرقاء بلمسات ذهبية، علبة التغليف، وتطبيقات الهوية على بطاقات العروض والتوصيل والتقييم.",
         en:"An identity board for the perfume brand: a blue-and-gold bottle, the packaging box, and the brand applied to offer, delivery and review cards."},
   media:[{t:"img",f:"perfume-identity",tag:"brand",cap:{ar:"لوحة هوية عطر باسل كريم الفاخرة",en:"Perfume identity board"}},{t:"img",f:"perfume-bottle",tag:"product",cap:{ar:"زجاجة عطر زرقاء فاخرة بلمسات ذهبية",en:"Blue perfume bottle with gold details"}},{t:"img",f:"perfume-box",tag:"product",cap:{ar:"علبة عطر باسل كريم",en:"Perfume box"}}] },
 { id:"stationery-brand", cat:"branding", featured:true, thumb:"stationery-board",
   title:{ar:"هوية باسل كريم للقرطاسية",en:"Basil Kareem Stationery Identity"},
   desc:{ar:"هوية متكاملة لعلامة قرطاسية بشعار كتاب وقلم، وشعار «كل ما تحتاجه .. في مكان واحد»، بخطوط Cairo وألوان الأزرق والبرتقالي، مع تطبيقات على الدفاتر والحقائب والأقلام.",
         en:"A complete identity for a stationery brand: a book-and-pencil logo, the tagline “everything you need .. in one place”, Cairo type, blue and orange palette, applied to notebooks, bags and pens."},
   tools:["Cairo","Gemini"],
   media:[{t:"img",f:"stationery-board",tag:"brand",cap:{ar:"لوحة هوية القرطاسية",en:"Stationery identity board"}},{t:"img",f:"brand-sheet",tag:"brand",cap:{ar:"دليل الألوان والشعار والخطوط",en:"Colour, logo and type guide"}},{t:"img",f:"brand-mockup",tag:"brand",cap:{ar:"بطاقة ودفتر بالهوية",en:"Business card and notebook"}},{t:"img",f:"pencil-cup",tag:"product",cap:{ar:"كوب الأقلام",en:"Pencil cup"}},{t:"img",f:"notebooks",tag:"product",cap:{ar:"دفاتر بالهوية",en:"Branded notebooks"}},{t:"img",f:"bag",tag:"product",cap:{ar:"حقيبة التسوق",en:"Shopping bag"}}] },
 { id:"timesmart", cat:"product", featured:true, thumb:"timesmart-ad",
   title:{ar:"TimeSmart — ساعة ذكية لإدارة الوقت",en:"TimeSmart — Smart Time Manager"},
   desc:{ar:"إعلان لجهاز TimeSmart مع واجهة المهام والمؤقّت، ومخطط تفكيك يشرح مكوّنات الجهاز من الشاشة واللوحة الإلكترونية إلى القاعدة.",
         en:"An ad for the TimeSmart desk device with its tasks and timer interface, plus an exploded diagram of its parts, from display and circuit board to base."},
   tools:["Gemini"],
   media:[{t:"img",f:"timesmart-ad",tag:"ad",cap:{ar:"إعلان الساعة الذكية لإدارة الوقت",en:"TimeSmart ad"}},{t:"img",f:"timesmart-exploded",tag:"info",cap:{ar:"مخطط تفكيك الجهاز",en:"Exploded diagram"}}] },
 { id:"headphones", cat:"education", thumb:"headphones-cutaway",
   title:{ar:"مخططات سماعة لاسلكية بالعربية",en:"Wireless Headphone Diagrams (Arabic)"},
   desc:{ar:"صورة منتج لسماعة سوداء، ومخططان تعليميان مُسمّيان بالعربية: مقطع داخلي ومخطط تفكيك يوضّحان البطارية واللوحة الإلكترونية ووحدة السماعة ومنفذ الشحن.",
         en:"A product shot of black wireless headphones and two Arabic-labelled educational diagrams, a cutaway and an exploded view, naming the battery, circuit board, driver and charging port."},
   media:[{t:"img",f:"headphones-photo",tag:"product",cap:{ar:"سماعات لاسلكية سوداء أنيقة",en:"Black wireless headphones"}},{t:"img",f:"headphones-cutaway",tag:"info",cap:{ar:"مخطط تفصيلي لسماعة رأس حديثة",en:"Cutaway diagram"}},{t:"img",f:"headphones-exploded",tag:"info",cap:{ar:"مخطط تفكيك سماعة لاسلكية",en:"Exploded diagram"}}] },
 { id:"health-presentation", cat:"presentations", thumb:null, doc:"health-presentation.pptx",
   title:{ar:"أهمية العناية بالصحة",en:"The Importance of Caring for Your Health"},
   sub:{ar:"عرض توعوي · الصحة والرفاهية",en:"Awareness presentation · Health and wellbeing"},
   desc:{ar:"عرض من 10 شرائح عنوانه «الجسد والنفس معًا... توازن يصنع حياة أفضل»، يغطي مفهوم الصحة الشامل والتغذية والرياضة والنوم والصحة النفسية والنظافة والعادات اليومية.",
         en:"A 10-slide deck, “body and mind together”, covering whole-person health, nutrition, exercise, sleep, mental health, hygiene and daily habits."},
   slides:{ar:["أهمية العناية بالصحة","مفهوم الصحة الشامل","التغذية الصحية المتوازنة","ممارسة الرياضة","النوم والراحة: وقود الجسم","الصحة النفسية: توازن الداخل","النظافة والوقاية من الأمراض","عادات تصنع صحتك... وعادات تهدمها","خطوات نحو حياة صحية","خلاصة العرض: صحتك مسؤوليتك"],
           en:null},
   media:[] },
 { id:"ai-future-work", cat:"video", featured:true, thumb:"ai-future-work-poster",
   title:{ar:"الذكاء الاصطناعي ومستقبل العمل",en:"AI and the Future of Work"},
   desc:{ar:"فيديو دعوة لاجتماع Zoom بعنوان «الذكاء الاصطناعي ومستقبل العمل» (الأحد 13 ديسمبر 2026، 9:30 صباحًا) بخلفيات رقمية مستقبلية.",
         en:"An invitation video for a Zoom meeting titled “AI and the Future of Work” (Sunday 13 December 2026, 9:30 am) set against futuristic digital backdrops."},
   media:[{t:"vid",f:"ai-future-work",tag:"video",cap:{ar:"الذكاء الاصطناعي ومستقبل العمل",en:"AI and the Future of Work"}}] },
 { id:"wolf-donkey", cat:"video", thumb:"wolf-donkey-poster",
   title:{ar:"مشهد الذئب والحمار",en:"The Wolf and the Donkey"},
   desc:{ar:"مشهد فيديو إبداعي بشخصيتين بقناعَي ذئب وحمار في ساحة خارجية.",en:"A creative video scene with two characters wearing wolf and donkey heads in an outdoor yard."},
   media:[{t:"vid",f:"wolf-donkey",tag:"exp",cap:{ar:"مشهد الذئب والحمار",en:"The Wolf and the Donkey"}}] },
 { id:"living-room", cat:"video", thumb:"living-room-poster",
   title:{ar:"مشهد حواري في صالون",en:"Living-Room Conversation"},
   desc:{ar:"مشهد حواري بين رجلين في غرفة جلوس بإضاءة دافئة.",en:"A conversation between two men in a warmly lit living room."},
   media:[{t:"vid",f:"living-room",tag:"video",cap:{ar:"مشهد حواري في صالون",en:"Living-room conversation"}}] },
 { id:"stadium", cat:"video", thumb:"stadium-poster",
   title:{ar:"مشهد ملعب كرة قدم",en:"Football Stadium Scene"},
   desc:{ar:"فيديو إبداعي من أجواء ملعب كرة قدم مكتظ بالجماهير.",en:"A creative video set in a packed football stadium."},
   media:[{t:"vid",f:"stadium",tag:"exp",cap:{ar:"مشهد ملعب كرة قدم",en:"Football stadium scene"}}] },
 { id:"city-aerial", cat:"ai", thumb:"city-aerial",
   title:{ar:"صورة واقعية لمدينة من الأعلى",en:"Realistic Aerial City Image"},
   desc:{ar:"لقطة جوية واقعية لمدينة وقت الغروب، مولّدة بالذكاء الاصطناعي.",en:"A realistic aerial view of a city at sunset, generated with AI."},
   tools:["Gemini"],
   media:[{t:"img",f:"city-aerial",tag:"ai",cap:{ar:"صورة واقعية لمدينة",en:"Aerial city image"}}] },
 { id:"library", cat:"other", thumb:"library",
   title:{ar:"مكتبة عصرية مضيئة وهادئة",en:"A Bright, Calm Modern Library"},
   desc:{ar:"مشهد مكتبة عصرية بنوافذ واسعة ورفوف كتب وطاولات قراءة.",en:"A modern library scene with large windows, bookshelves and reading tables."},
   media:[{t:"img",f:"library",tag:"exp",cap:{ar:"مكتبة عصرية مضيئة وهادئة",en:"Modern library"}}] }
];
window.CERTIFICATES = []; // {title:{ar,en}, img:"media/img/cert1.webp"} — shown automatically when filled
