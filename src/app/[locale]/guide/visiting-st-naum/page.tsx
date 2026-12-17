import Link from 'next/link';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const destinationMap = 'https://maps.app.goo.gl/s8JhZaSRJxDGzAvX6';
const content = {
  zh: {
    title: "从奥赫里德到圣瑙姆修道院：游船、泉群与返程", subtitle: "湖上游船和泉群手划船怎么选？上岸后先去哪里？",
    intro: "从奥赫里德港出发的游船沿湖前往圣瑙姆。到了南岸，想看教堂壁画就往高岸上的修道院走，想看黑德林河（Crn Drim）的泉水则往修道院东侧走。泉区手划船只在当地游览，回奥赫里德还要到湖边搭返程船，或提前安排车辆。",
    bankTitle: "站在岸边能看到什么？",
    bank: "加利契察国家公园介绍，这里既有地表泉，也有从水下涌出的泉眼。水底石块呈现的黄绿、蓝绿和褐色，部分来自附着的藻类。在开放的岸边可以观察水色和水流，未必能看清每个出水点。若想从水面近看，先问船夫当天会划到哪里。",
    optionsTitle: '如何从奥赫里德抵达',
    options: [
      ['沿湖公路与自驾', '从奥赫里德沿湖东岸向南行驶，经佩什塔尼和格拉迪什特往柳巴尼什塔方向。出发前查看道路条件，抵达后按现场指示停车；停车收费可能独立于教堂票价。'],
      ["季节性游船", "以 Armada 的圣瑙姆一日游为例，网上订票期为每年 5 至 9 月，船公司称会至少提前 7 天确认最终船期。主港上船，部分酒店码头须预约接船。行程含骨头湾停靠，博物馆门票、教堂参观费和泉区手划船费另计。恶劣天气可能导致取消。"],
      ['巴士及当地交通', '南岸公共交通的班次与终点可能随季节变化。先确认车辆是否抵达圣瑙姆入口，而非仅到附近村庄，并预先查好返程班次。'],
    ],
    timetableTitle: '开放时间与门票应如何核对',
    timetable: ['教堂内部：宗教活动、节庆及季节可能影响开放；进入前查看入口公告与着装要求。', '外围庭院：与教堂室内可能有不同访问安排，不应把全年全天开放当作保证。', '泉群划艇：现场营运、天气与保护规定会影响是否出船；费用和时长需向现场确认。', '付款准备：备少量当地货币，不能假定每个服务点都可刷卡。'],
    routeTitle: "从圣瑙姆下船到返程的五个步骤",
    route: [
      "下船前记下船名、集合码头和最迟登船时间。行程表上的“抵达奥赫里德”比你要赶的离岸时间晚。",
      "若主要想看壁画和圣人墓，先去修道院看教堂入口公告。遇到礼拜暂停参观，先问能否稍后再进。",
      "从修道院往东找泉区指示，沿开放的岸边步道看水。遇到围栏或步道尽头就原路折返，别把对岸当作回码头的捷径。",
      "想乘手划船，先问还要等多久、在哪里下船。把候船、划船和走回湖船码头的时间加起来，再决定是否上船。",
      "时间紧就留在岸上，沿来路回集合处。若还想去湖滩，先确认自己的回程交通能否从那里接人。"
    ],
    combine: '顺路的其他景点', combines: ['圣瑙姆泉群：观察喀斯特泉水与湿地', '柳巴尼什塔湖滩：沿湖岸短暂停留', '骨头湾水上博物馆：了解史前木桩聚落'],
    faqTitle: '出发前常见问答', faq: [
      [
        "只有半天，适合从奥赫里德坐船吗？",
        "Armada 把这条线列为一日游，其中还有沿途停靠。如果中午前后必须回城，优先安排能约定返程的车辆，或另选日期。"
      ],
      [
        "网上找不到出发日期，代表停航吗？",
        "网上订票有季节限制，空白日期也可能还没排定。向船公司询问具体日期的往返安排，未确认前别把湖船当作回程保障。"
      ],
      [
        "住在湖边酒店，可以直接在酒店上船吗？",
        "Armada 只接受部分酒店码头的提前预约。请让船公司确认码头名称和接船时间，未获确认就按主港出发安排行程。"
      ],
      [
        "不坐手划船还能看泉水吗？",
        "可以在开放的岸边看清水和水底石块。岸边视角和船上不同，想找水下泉眼可先问当地船夫哪些位置当天看得清。"
      ],
      [
        "买了湖船票，进教堂还要另外付费吗？",
        "Armada 的往返船票未含教堂门票。到教堂入口看当日参观公告，别用庭院能否进入来判断教堂是否开放。"
      ],
      [
        "同行的人分开参观，约在哪里见面？",
        "约在船员指定的回程登船点，拍下船名和附近标志。只说“码头”容易让一方在泉区等手划船，另一方在湖边等回程船。"
      ]
    ],
    operator: "Armada 船公司：圣瑙姆航线、预订季节与取消条件",
    map: '打开圣瑙姆 Google 地图定位', home: '返回景点首页', sourceTitle: '国家公园、旅游机构与船公司资料', sources: ['加利契察国家公园：圣瑙姆旅游区', '北马其顿旅游机构：修道院指南'],
  },
  en: {
    title: "Ohrid to St Naum Monastery: Boats, Springs and the Return Trip", subtitle: "Which boat takes you to the springs, and what can you see on foot?",
    intro: "The cruise from Ohrid brings you to St Naum on the southern shore of Lake Ohrid. Head up to the monastery for frescoes and lake views, or east of the monastery for the Crn Drim springs. The rowboats at the springs stay in the area. You need a separate way back to Ohrid.",
    bankTitle: "What can you see from the bank?",
    bank: "Galičica National Park describes springs that rise both at the surface and underwater. Look through the clear water at the stones. Algae growing on them give the stream bed shades of brown, yellow-green and blue-green. You may see the colours clearly from the bank without spotting where water wells up. Ask a rower which springs are visible on the day.",
    optionsTitle: 'How to reach St Naum from Ohrid',
    options: [
      ['Lakeshore road and car', 'Follow the east shore south past Peštani and Gradište toward Ljubaništa. Check conditions before departure and follow local parking signs. Parking fees may be separate from church admission.'],
      ["Seasonal excursion boats", "Armada opens online bookings for its St Naum day cruise from May through September and says it finalises sailings at least seven days ahead. Boats leave from Ohrid’s main port, with advance pickup available at selected hotel piers. The cruise stops at the Bay of Bones. Museum entry, church admission and the springs rowboat cost extra. Bad weather can cancel a sailing."],
      ['Bus and local transport', 'South-shore service patterns and terminal stops can vary by season. Confirm that your service reaches the monastery entrance rather than stopping in a nearby village, and check the return trip.'],
    ],
    timetableTitle: 'Checking hours and admission',
    timetable: ['Church interior: worship, holidays and the season may affect visitor access; read entrance notices and dress respectfully.', 'Outer grounds: arrangements can differ from church access; do not assume every area is open at all hours.', 'Spring rowboats: weather, conservation rules and local operations determine availability; confirm fare and duration on arrival.', 'Payment: carry some local currency rather than assuming every operator accepts cards.'],
    routeTitle: "From the St Naum landing back to your boat",
    route: [
      "Before going ashore, note the boat name, meeting point and boarding deadline. Check the departure from St Naum carefully. Arrival back in Ohrid is a later entry on the itinerary.",
      "If the frescoes and tomb are your priority, check the church entrance first. If a service is in progress, ask whether visitors can enter later.",
      "Look east of the monastery for signs to the springs. Follow open paths along the bank and retrace your steps at any barrier or trail end. A view across the water does not guarantee a walking route back.",
      "Before joining the rowboat queue, ask about the wait, trip length and drop-off point. Allow time to walk from there back to your lake boat.",
      "If time is short, stay on the bank and return the way you came. Only add a beach stop if you know where your return transport can pick you up."
    ],
    combine: 'Other places along the route', combines: ['St Naum Springs: karst water and wetland observation', 'Ljubaništa Beach: a quiet lakeshore break', 'Bay of Bones Museum: reconstructed prehistoric stilt settlement'],
    faqTitle: 'Frequently asked questions', faq: [
      [
        "Can I fit the cruise into half a day?",
        "Armada lists a full-day excursion with stops along the way. If you need to be back in Ohrid by lunchtime, arrange a driver with a fixed pickup or choose another day."
      ],
      [
        "Does a blank booking calendar mean no boats run?",
        "Online sales are seasonal and dates may still be pending. Ask the operator to confirm both legs for your date before relying on a lake crossing home."
      ],
      [
        "Can I board at my hotel?",
        "Armada offers advance collection at selected piers. Get the pier name and pickup time confirmed before skipping the main port."
      ],
      [
        "Can I see the springs without hiring a rowboat?",
        "You can look into the water from open stretches of bank. If you want to see a particular underwater spring, ask a local rower where it is visible from that day."
      ],
      [
        "Does my cruise ticket cover the church?",
        "Armada excludes church entry from its return fare. Check the notice at the church door even if the courtyard is already open."
      ],
      [
        "Where should our group meet if we split up?",
        "Agree on the return landing specified by the crew and take a photo of a landmark there. Saying “the boats” could leave one person waiting by the spring rowboats and another at the lakeshore."
      ]
    ],
    operator: "Armada: St Naum itinerary, seasonal bookings and cancellation terms",
    map: 'Open St Naum on Google Maps', home: 'Back to the attraction guide', sourceTitle: 'Park, tourism and cruise information', sources: ['Galičica National Park: St Naum tourist complex', 'North Macedonia tourism agency: monastery guide'],
  },
};

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
  const {locale}=await params; const c=locale==='zh'?content.zh:content.en;
  const base='https://www.saintnaummonastery.com'; const path='guide/visiting-st-naum';
  const url = `${base}/${locale==='zh'?'':'en/'}${path}`;
  const description = locale === 'zh'
    ? '从奥赫里德港到圣瑙姆修道院，查游船订票季节、酒店码头接船条件和返程集合点。了解教堂门票、岸边看泉与手划船的区别。'
    : 'Plan a boat trip from Ohrid to St Naum Monastery. Check seasonal bookings, church admission, walks by the springs and where to meet your return boat.';
  return {title:c.title, description,
    openGraph: {title:c.title, description, url, type:'article', locale:locale==='zh'?'zh_CN':'en_US'},
    alternates:{canonical:url,languages:{zh:`${base}/${path}`,en:`${base}/en/${path}`}}};
}

export default async function VisitingGuide({params}:{params:Promise<{locale:string}>}){
  const {locale}=await params;setRequestLocale(locale);const zh=locale==='zh';const c=zh?content.zh:content.en;
  const slugs=['saint-naum-springs','ljubanista-beach','bay-of-bones'];
  const root=`https://www.saintnaummonastery.com${zh?'':'/en'}`;
  const breadcrumb={ '@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
    {'@type':'ListItem',position:1,name:zh?'首页':'Home',item:root||'https://www.saintnaummonastery.com/'},
    {'@type':'ListItem',position:2,name:c.title,item:`${root}/guide/visiting-st-naum`},
  ]};
  return <><Header/><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}}/>
    <section className="pt-32 pb-16 px-5" style={{background:'var(--bg-tertiary)'}}><div className="max-w-4xl mx-auto"><Link href={zh?'/':'/en'} className="text-sm underline" style={{color:'var(--accent)'}}>← {c.home}</Link><h1 className="text-4xl sm:text-5xl font-semibold mt-7 mb-4">{c.title}</h1><p className="text-xl leading-8" style={{color:'var(--text-secondary)'}}>{c.subtitle}</p><a href={destinationMap} target="_blank" rel="noopener noreferrer" className="inline-block mt-7 rounded-full px-6 py-3 text-white font-semibold" style={{background:'var(--accent)'}}>{c.map} ↗</a></div></section>
    <section className="section-padding px-5"><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-semibold mb-5">{zh?'探索与行前准备':'Overview and planning'}</h2><p className="leading-8" style={{color:'var(--text-secondary)'}}>{c.intro}</p><div className="mt-9 p-7 rounded-xl border" style={{background:'var(--bg-tertiary)',borderColor:'var(--border-color)'}}><h2 className="text-2xl font-semibold mb-4">{c.bankTitle}</h2><p className="leading-8">{c.bank} <Link className="underline" href={zh?'/nearby/saint-naum-springs':'/en/nearby/saint-naum-springs'}>{zh?'查看圣瑙姆泉群指南':'Explore St Naum Springs'} →</Link></p></div></div></section>
    <section className="section-padding px-5" style={{background:'var(--bg-tertiary)'}}><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-semibold mb-6">{c.optionsTitle}</h2><div className="grid gap-5">{c.options.map(([h,t])=><article key={h} className="rounded-xl p-6" style={{background:'var(--bg-secondary)'}}><h3 className="text-xl font-semibold mb-3">{h}</h3><p className="leading-8" style={{color:'var(--text-secondary)'}}>{t}</p></article>)}</div><h2 className="text-3xl font-semibold mt-14 mb-6">{c.timetableTitle}</h2><ul className="list-disc pl-6 space-y-3 leading-8">{c.timetable.map(x=><li key={x}>{x}</li>)}</ul></div></section>
    <section className="section-padding px-5"><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-semibold mb-7">{c.routeTitle}</h2><ol className="space-y-5">{c.route.map((x,i)=><li key={x} className="flex gap-4"><span className="rounded-full w-9 h-9 flex-shrink-0 flex items-center justify-center text-white" style={{background:'var(--accent)'}}>{i+1}</span><p className="pt-1 leading-7">{x}</p></li>)}</ol><h2 className="text-3xl font-semibold mt-14 mb-6">{c.combine}</h2><div className="grid sm:grid-cols-3 gap-4">{c.combines.map((x,i)=><Link href={`${zh?'':'/en'}/nearby/${slugs[i]}`} key={x} className="rounded-xl p-5 border font-medium hover:underline" style={{borderColor:'var(--border-color)'}}>{x} →</Link>)}</div></div></section>
    <section className="section-padding px-5" style={{background:'var(--bg-tertiary)'}}><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-semibold mb-7">{c.faqTitle}</h2><div className="space-y-5">{c.faq.map(([q,a])=><article key={q}><h3 className="text-lg font-semibold mb-2">{q}</h3><p className="leading-8">{a}</p></article>)}</div><h2 className="text-2xl font-semibold mt-14 mb-4">{c.sourceTitle}</h2><ul className="space-y-3"><li><a target="_blank" rel="noopener noreferrer" className="underline" href="https://galicica.org.mk/en/attractions/tourist-attractions/tourist-complex-sv-naum/">{c.sources[0]}</a></li><li><a target="_blank" rel="noopener noreferrer" className="underline" href="https://tourismmacedonia.gov.mk/wp-content/uploads/2018/09/A-gudie-to-the-monasteries-in-the-RM-1.pdf">{c.sources[1]}</a></li><li><a target="_blank" rel="noopener noreferrer" className="underline" href="https://armada.mk/tours/cruise-to-st-naum-monastery/">{c.operator}</a></li></ul></div></section>
  </main><Footer/></>;
}
