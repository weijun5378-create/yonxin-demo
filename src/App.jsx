import motorImages from './motorImages.js';
const characteristics={
 S:['Standard','标准型'],SQ:['High speed','快速型'],SS:['Ultra-short body','超短型'],SL:['Quiet operation','静音型'],
 E:['Built-in receiver','内置接收'],R:['Built-in receiver','内置接收'],M:['Manual override','手动型'],
 RM:['Manual override · Built-in receiver','手动型 · 内置接收'],'RM-C':['Manual override · Built-in receiver · External 70 W LED','手动型 · 内置接收 · 外接 70W LED 灯']
};
function features(r,en){
 const code=r.series.slice(4).replace(/DC$/,'');
 const limit=code==='E'?['Electronic limits','电子限位']:['Mechanical limits','机械限位'];
 return [limit,characteristics[code]].map(pair=>pair[en?0:1]).join(' · ');
}
function MotorCards({items,en,enquire}){
 const [limit,more]=useState(8);
 return <><style>{`
 .motorRow{border-top:1px solid #ddd;padding-top:44px;content-visibility:auto;contain-intrinsic-size:auto 590px}
 .motorRow .modelName{font-size:clamp(24px,3.15vw,48px);letter-spacing:-.035em;overflow-wrap:anywhere}
 .motorRow .productStage{height:auto;aspect-ratio:1.25}
 .motorRow .productStage img{max-height:43%;object-fit:contain}
 .motorRow .featureCopy{min-width:0;padding-right:0}
 .motorRow .specs{gap:24px}
 .motorRow .specs>div+div{padding-left:24px}
 .motorRow details{margin:0 0 24px}
 .motorRow summary{cursor:pointer;color:var(--green);padding:8px 0}
 .motorRow details p{line-height:1.8;margin-top:8px}
 .moreModels{display:block;margin:46px auto}
 @media(max-width:760px){.motorRow{padding-top:25px}.motorRow .productStage small{bottom:15px;left:18px}.motorRow .modelName{font-size:7vw}}
 `}</style>
 {items.slice(0,limit).map(r=>{
 const diameter=r.series.slice(2,4);
 const spec=models.find(m=>m[0]===r.name);
 return <article className="featured motorRow" key={r.name}>
 <div className="productStage"><img loading="lazy" src={motorImages[r.page]} alt={r.series}/><small>YONGXIN · {r.series}</small></div>
 <div className="featureCopy"><p className="eyebrow">{r.series} · {r.power}</p>
 <h2 className="modelName">{r.name}</h2><div className="greenRule"/>
 <h3>Φ{diameter} {en?'Tubular motor':'管状电机'}</h3>
 <p className="featureLead">{features(r,en)}</p>
 <div className="specs"><div><small>{en?'Rated torque':'额定扭矩'}</small><strong>{r.torque} N·m</strong></div>
 <div><small>{en?'Rated speed':'额定转速'}</small><strong>{r.speed} rpm</strong></div></div>
 <details><summary>{en?'View specifications':'查看产品参数'}</summary>
 <p>{en?'Supply':'供电'} · {r.power} {spec?'230V / 50Hz':''}<br/>{en?'Diameter':'管径'} · {diameter} mm<br/>
 {en?'Torque / speed':'扭矩 / 转速'} · {r.torque} N·m / {r.speed} rpm
 {spec&&<><br/>{spec[3]} W · {spec[4]} A · IP44</>}</p></details>
 <button className="button" onClick={()=>enquire(r.name)}>{en?'Enquire about this model':'咨询此型号'} <span aria-hidden="true">→</span></button></div>
 </article>})}
 {limit<items.length&&<button className="button outline moreModels" onClick={()=>more(limit+8)}>{en?'Show more models':'加载更多型号'}　{limit} / {items.length}</button>}</>
}
import {EnquiryForm} from './EnquiryForm.jsx';
import {LegalLinks,LegalPage,CookieSettings,legalTitles} from './Legal.jsx';
import {FactoryDetails,DownloadCenter,CompanyNews} from './CompanySections.jsx';
import {normalizeSearch,searchProducts} from './search.mjs';
import React,{useState,useRef,useEffect} from 'react';
const A=import.meta.env.BASE_URL+'assets/';
const families=[{id:'motor',name:'管状电机',en:'TUBULAR MOTORS',img:'motor.png',desc:'交流与直流驱动，适配卷帘、遮阳篷与门窗应用。'},{id:'curtain',name:'窗帘电机',en:'CURTAIN MOTORS',img:'curtain.png',desc:'平稳开合，让日常的光影调节更加从容。'},{id:'controls',name:'控制系统',en:'CONTROL SYSTEMS',img:'controls.png',desc:'遥控器、墙面控制与接收器，连接每一次操作。'},{id:'accessories',name:'配件',en:'ACCESSORIES',img:'accessories.png',desc:'驱动轮、适配环与安装配件，完善驱动系统。'}];
const models=[['YX35S-3/28',3,28,120,'0.52'],['YX35S-6/17',6,17,120,'0.52'],['YX35S-6/28',6,28,140,'0.60'],['YX35S-10/17',10,17,140,'0.60'],['YX35S-13/12',13,12,150,'0.65']];
const catalogue = Object.entries({
  "18": [
    "YX35S-3/28",
    "YX35S-6/17",
    "YX35S-6/28",
    "YX35S-10/17",
    "YX35S-13/14",
    "YX35S-13/12"
  ],
  "19": [
    "YX35R-3/28",
    "YX35R-6/17",
    "YX35R-6/28",
    "YX35R-10/17",
    "YX35R-13/14"
  ],
  "20": [
    "YX35E-3/28",
    "YX35E-6/17",
    "YX35E-6/28",
    "YX35E-10/17",
    "YX35E-13/14"
  ],
  "21": [
    "YX45S-10/15",
    "YX45S-10/26",
    "YX45S-15/15",
    "YX45S-20/15",
    "YX45S-20/26",
    "YX45S-30/15",
    "YX45S-40/15",
    "YX45S-50/12",
    "YX45S-70/9"
  ],
  "22": [
    "YX45SQ-2/40",
    "YX45SQ-2/70"
  ],
  "23": [
    "YX45SS-10/15",
    "YX45SS-20/15"
  ],
  "24": [
    "YX45SL-3/28",
    "YX45SL-6/17",
    "YX45SL-6/28",
    "YX45SL-10/17",
    "YX45SL-13/14"
  ],
  "25": [
    "YX45R-10/15",
    "YX45R-10/26",
    "YX45R-15/15",
    "YX45R-20/15",
    "YX45R-20/26",
    "YX45R-30/15",
    "YX45R-40/15",
    "YX45R-50/12",
    "YX45R-70/9"
  ],
  "26": [
    "YX45E-10/15",
    "YX45E-10/26",
    "YX45E-15/15",
    "YX45E-20/15",
    "YX45E-20/26",
    "YX45E-30/15",
    "YX45E-40/15",
    "YX45E-50/12",
    "YX45E-70/9"
  ],
  "32": [
    "YX45M-10/15",
    "YX45M-10/26",
    "YX45M-15/15",
    "YX45M-20/15",
    "YX45M-20/26",
    "YX45M-30/15",
    "YX45M-40/15",
    "YX45M-50/12",
    "YX45M-70/9"
  ],
  "33": [
    "YX45RM-10/15",
    "YX45RM-10/26",
    "YX45RM-15/15",
    "YX45RM-20/15",
    "YX45RM-20/26",
    "YX45RM-30/15",
    "YX45RM-40/15",
    "YX45RM-50/12",
    "YX45RM-70/9"
  ],
  "34": [
    "YX45RM-C-10/15",
    "YX45RM-C-10/26",
    "YX45RM-C-15/15",
    "YX45RM-C-20/15",
    "YX45RM-C-20/26",
    "YX45RM-C-30/15",
    "YX45RM-C-40/15",
    "YX45RM-C-50/12",
    "YX45RM-C-70/9"
  ],
  "36": [
    "YX59S-60/15",
    "YX59S-80/15",
    "YX59S-100/12",
    "YX59S-120/9",
    "YX59S-140/9",
    "YX59S-190/9"
  ],
  "37": [
    "YX59M-60/15",
    "YX59M-80/15",
    "YX59M-100/12",
    "YX59M-120/9",
    "YX59M-140/9",
    "YX59M-180/5"
  ],
  "38": [
    "YX59M-190/9"
  ],
  "39": [
    "YX59RM-60/15",
    "YX59RM-80/15",
    "YX59RM-100/12",
    "YX59RM-120/9",
    "YX59RM-140/9",
    "YX59RM-190/9"
  ],
  "40": [
    "YX59E-60/15",
    "YX59E-80/15",
    "YX59E-100/12",
    "YX59E-120/9",
    "YX59E-140/9",
    "YX59E-190/9"
  ],
  "42": [
    "YX35SDC-3/28",
    "YX35SDC-6/17",
    "YX35SDC-10/12"
  ],
  "43": [
    "YX35RDC-3/28",
    "YX35RDC-6/17",
    "YX35RDC-10/12"
  ],
  "46": [
    "YX45MDC-15/15",
    "YX45MDC-20/15",
    "YX45MDC-25/9",
    "YX45MDC-35/12",
    "YX45MDC-50/9"
  ],
  "47": [
    "YX45RMDC-15/15",
    "YX45RMDC-20/15",
    "YX45RMDC-25/9",
    "YX45RMDC-35/12",
    "YX45RMDC-50/9"
  ],
  "50": [
    "YX45RDC-15/15",
    "YX45RDC-20/15",
    "YX45RDC-25/9",
    "YX45RDC-35/12"
  ],
  "48": [
    "YX45EDC-15/15"
  ]
}).flatMap(([page,names])=>names.map(name=>{
 const series=name.slice(0,name.lastIndexOf('-'));
 const [torque,speed]=name.slice(series.length+1).split('/');
 const power=series.includes('DC')?'DC':'AC';
 return {name,page,series,power,torque,speed};
}));
export function App(){const [filter,setFilter]=useState('all'),[query,setQuery]=useState(''),[menu,setMenu]=useState(false),[selected,setSelected]=useState(null),[model,setModel]=useState(0),[enquiryProduct,setEnquiryProduct]=useState('');const dialog=useRef();const [copyStatus,setCopyStatus]=useState('');
const copyWechat=async()=>{try{await navigator.clipboard.writeText('+8613906681398');setCopyStatus('copied')}catch{setCopyStatus('manual')}};
const [lang,setLang]=useState(()=>{try{return localStorage.getItem('yongxin-language')==='zh'?'zh':'en'}catch{return 'en'}});
const [mapsAllowed,setMapsAllowed]=useState(false);const cookieDialog=useRef();
const [legalRoute,setLegalRoute]=useState(()=>typeof window==='undefined'?'':window.location.hash.slice(1));
useEffect(()=>{const update=()=>{setLegalRoute(window.location.hash.slice(1))};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);
const switchLanguage=()=>{const next=lang==='en'?'zh':'en';setLang(next);try{localStorage.setItem('yongxin-language',next)}catch{}};
const settings=()=>cookieDialog.current.showModal();
const cookieControls=<CookieSettings dialogRef={cookieDialog} lang={lang} mapsAllowed={mapsAllowed} setMapsAllowed={setMapsAllowed} clearLanguage={()=>{try{localStorage.removeItem('yongxin-language')}catch{}setLang('en')}}/>;
useEffect(()=>{document.documentElement.lang=lang==='en'?'en':'zh-CN';document.title=lang==='en'?'YONGXIN | Tubular Motors & Shading Drives':'甬欣机电 | 门窗与遮阳驱动'},[lang]);
const show=(item)=>{setSelected(item);setModel(item.modelIndex??0);dialog.current.showModal()};
const choose=(id)=>{setFilter(id);setSeries('');setQuery('');document.getElementById('products').scrollIntoView({behavior:'smooth'})};
const searching=query.trim().length>0;
const results=searching?searchProducts(families,models,query,filter):families.filter(x=>filter==='all'||x.id===filter);
const [series,setSeries]=useState('');
const visible=results.filter(x=>x.id!=='motor');
const matches=['all','motor'].includes(filter)?catalogue.filter(r=>results.some(x=>x.modelName===r.name)||query.trim().split(/\s+/).every(t=>
 normalizeSearch([r.name,features(r,true),features(r,false),r.power,r.power==='DC'?'直流':'交流',r.torque+'Nm',r.speed+'rpm',r.name.slice(2,4)+'mm','管状电机 tubular motor'].join(' ')).includes(normalizeSearch(t)))):[];
const listed=matches.filter(r=>!series||series===r.series);
const count=new Set([...(series?[]:visible).map(v=>v.modelName||v.id),...listed.map(r=>r.name)]).size;
const en=lang==='en';
if(Object.hasOwn(legalTitles,legalRoute))return <><LegalPage kind={legalRoute} lang={lang} onLanguage={switchLanguage} onSettings={settings}/>{cookieControls}</>;
return localize(<><header><a href="#home" className="brand" aria-label="甬欣首页"><img src={A+'logo.png'} alt="YONGXIN 甬欣机电"/></a><nav className={menu?'open':''}>{[['products','产品中心'],['applications','应用场景'],['about','关于甬欣'],['downloads','下载中心'],['news','公司动态'],['contact','联系我们']].map(([id,name])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{name}</a>)}</nav><button className="languageSwitch" aria-label="Switch language" onClick={switchLanguage}>{lang==='en'?'中文':'English'}</button><button className="menu" onClick={()=>setMenu(!menu)} aria-expanded={menu}>菜单</button><a className="navContact" href="#contact">产品咨询</a></header>
<main><section id="home" className="hero"><img className="heroImage" src={A+'motor-hero.png'} alt="甬欣橙色管状电机场景渲染"/><div className="heroCopy"><p className="eyebrow">精密驱动 · 智能生活</p><h1>精准驱动，<br/>每一次开合。</h1><p className="subtitle">交流与直流管状电机 · 窗帘电机 · 控制系统</p><a className="button" href="#products">查找适合的电机 <span aria-hidden="true">→</span></a></div><span className="heroNote">YONGXIN / TUBULAR MOTOR</span></section>
<section className="familyTiles wrap" aria-label="产品分类">{families.map(f=><button key={f.id} onClick={()=>choose(f.id)}><span>{f.name}</span><span className="circle" aria-hidden="true">→</span><img src={A+f.img} alt={f.name}/></button>)}</section>
<section className="featured wrap"><div className="productStage"><img src={A+'motor.png'} alt="样册中的 YX35S 管状电机"/><small>YONGXIN · YX35S</small></div><div className="featureCopy"><p className="eyebrow">精选产品 / FEATURED</p><h2 className="modelName">YX35S</h2><div className="greenRule"/><h3>Φ35 管状电机</h3><p className="featureLead">机械限位 · 紧凑设计</p><p className="muted">以紧凑结构融入卷帘、斑马帘、天窗帘与投影幕。机械限位开关搭配外置开关或接收器，满足不同控制需求。</p><div className="specs"><div><small>电源规格</small><strong>230V / 50Hz</strong></div><div><small>防护等级</small><strong>IP44</strong></div></div><button className="button" onClick={()=>show(families[0])}>查看产品参数 <span aria-hidden="true">→</span></button></div></section>
<section id="applications" className="application wrap"><img src={A+'interior.png'} alt="配备卷帘的现代居住空间，应用示意"/><div><p className="eyebrow">应用场景 / APPLICATIONS</p><h2>让光影，<br/>更自在。</h2><p>从室内窗帘到户外遮阳，<br/>为不同空间提供合适的驱动方案。</p><a className="button outline" href="#products">探索产品应用 <span aria-hidden="true">→</span></a></div></section>
<div className="applicationsList wrap">{['卷帘与斑马帘','窗帘与室内遮阳','遮阳篷与卷门'].map((s,i)=><button key={s} onClick={()=>choose(i===1?'curtain':'motor')}><small>0{i+1}</small><h3>{s}</h3><span>发现驱动方案 →</span></button>)}</div>
<section id="products" className="products wrap"><div className="sectionHeading"><div><p className="eyebrow">PRODUCT COLLECTION</p><h2>找到你的驱动方案。</h2></div></div><div className="filters"><div role="group" aria-label="产品分类筛选">{[{id:'all',name:'全部产品'},...families].map(f=><button key={f.id} aria-pressed={filter===f.id} className={filter===f.id?'active':''} onClick={()=>{setSeries('');setFilter(f.id)}}>{f.name}</button>)}</div><input type="search" aria-label="搜索产品" placeholder={lang==='en'?'Model, application or specification':'搜索型号、应用或参数'} value={query} onChange={e=>{setSeries('');setQuery(e.target.value)}}/>{query&&<button className="searchClear" onClick={()=>{setSeries('');setQuery('')}}>{lang==='en'?'Clear':'清除'}</button>}</div><p className="searchSummary" role="status" aria-live="polite">{searching?(lang==='en'?`${count} matching results`:`找到 ${count} 项结果`):(lang==='en'?'Search listed models, applications or specifications, e.g. YX35S-10/17, roller or 230V.':'支持搜索已录入型号、应用或参数，例如 YX35S-10/17、卷帘、230V。')}</p>{!!matches.length&&<div style={{marginTop:32}}>
<label>{en?'Motor series':'电机系列'}　<select style={{padding:10,borderRadius:8}} value={series} onChange={e=>setSeries(e.target.value)}>
<option value="">{en?'All series':'全部系列'}</option>
{[...new Set(matches.map(r=>r.series))].map(v=><option key={v}>{v}</option>)}</select>　{listed.length} {en?'models':'个型号'}</label>
<MotorCards key={JSON.stringify([filter,query,series])} items={listed} en={en} enquire={name=>{setEnquiryProduct(name);document.getElementById('contact').scrollIntoView({behavior:'smooth'})}}/></div>}
{!series&&visible.length>0&&<div className="productGrid">{visible.map(f=><button className="productCard" key={f.resultId||f.id} onClick={()=>show(f)}><div><img src={A+f.img} alt={f.name}/></div><small>{f.en}</small><h3>{f.modelName||f.name}<span aria-hidden="true">↗</span></h3>{f.spec&&<p>{f.spec}</p>}<p>{f.desc}</p></button>)}</div>}{!count&&<div className="empty">未找到相关产品。<button onClick={()=>{setSeries('');setQuery('');setFilter('all')}}>查看全部产品</button></div>}</section>
<section id="about" className="about wrap"><p className="eyebrow">ABOUT YONGXIN</p><h2>专注门窗与遮阳驱动，<br/><span>让每一次开合更从容。</span></h2><div className="aboutBottom"><p>甬欣机电位于中国宁波，专注交流、直流管状电机与窗帘电机制造。产品应用于电动卷帘、遮阳篷、卷门及窗帘等场景，服务欧洲、美洲、中东、澳大利亚及亚洲市场。</p><p>以专业制造与系统化质量管理，持续完善电机装配、综合测试与静音测试环节，为客户提供适合实际应用的驱动产品。</p></div></section>
<FactoryDetails lang={lang}/><DownloadCenter lang={lang}/><CompanyNews lang={lang}/><section id="support" className="support wrap"><div><p className="eyebrow">TECHNICAL SUPPORT</p><h2>从选型，到安装。</h2><p>查看产品规格、接线说明与配套附件，<br/>为你的项目找到合适的组合。</p></div><a href={A+'yongxin-catalog-2026.pdf'} target="_blank" rel="noreferrer"><span>01 / 产品资料</span><h3>2026 产品目录</h3><p>型号 · 技术参数 · 接线图 · 配件</p><b>打开样册 ↗</b></a><a href="#contact"><span>02 / 选型支持</span><h3>聊聊你的应用需求</h3><p>告诉我们应用场景、电源与负载需求。</p><b>联系甬欣 ↗</b></a></section>
<section id="contact" className="contact wrap"><div><p className="eyebrow">LET’S TALK</p><h2>下一次开合，<br/>从这里开始。</h2><a href="mailto:info@yxtubularmotor.com">info@yxtubularmotor.com</a><div className="directContacts"><a href="https://wa.me/8613906681398" target="_blank" rel="noopener noreferrer"><strong>WhatsApp ↗</strong><span>+86 1390 668 1398</span></a><div><strong>{lang==='en'?'WeChat':'微信'}</strong><span>+86 1390 668 1398</span><button type="button" onClick={copyWechat}>{lang==='en'?'Copy number':'复制号码'}</button></div><small role="status">{copyStatus==='copied'?(lang==='en'?'WeChat number copied. Paste it into WeChat to find us.':'微信号码已复制，请在微信中粘贴搜索添加。'):copyStatus==='manual'?(lang==='en'?'Please copy the number above and search in WeChat.':'请手动复制上方号码，在微信中搜索添加。'):''}</small></div><p>中国宁波 · 骆驼工业区骆兴西路 1 号<br/>邮编 315202</p><div className="factoryMap">{mapsAllowed?<iframe title={lang==='en'?'Yongxin factory location on Google Maps':'甬欣工厂 Google 地图'} src={'https://maps.google.com/maps?q=' + encodeURIComponent('中国浙江省宁波市镇海区骆驼工业区骆兴西路1号') + '&output=embed&hl=' + (lang==='en'?'en':'zh-CN')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>:<div className="mapConsent"><h3>{lang==='en'?'Google Maps':'Google 地图'}</h3><p>{lang==='en'?'Loading this map connects to Google, which may use cookies and receive your IP address and device information.':'加载地图将连接 Google，Google 可能使用 Cookie 并接收 IP 地址及设备信息。'}</p><a href="#cookies">{lang==='en'?'Read Cookie statement':'阅读 Cookie 声明'}</a><button onClick={settings}>{lang==='en'?'Map privacy settings':'地图隐私设置'}</button></div>}<a href="https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%9B%BD%E6%B5%99%E6%B1%9F%E7%9C%81%E5%AE%81%E6%B3%A2%E5%B8%82%E9%95%87%E6%B5%B7%E5%8C%BA%E9%AA%86%E9%A9%BC%E5%B7%A5%E4%B8%9A%E5%8C%BA%E9%AA%86%E5%85%B4%E8%A5%BF%E8%B7%AF1%E5%8F%B7" target="_blank" rel="noopener noreferrer">{lang==='en'?'Open in Google Maps ↗':'在 Google 地图中打开 ↗'}</a><small>{lang==='en'?'Map based on the factory address.':'地图按工厂地址定位。'}</small></div></div><EnquiryForm lang={lang} product={enquiryProduct}/></section></main>
<footer><div className="wrap footerInner"><div><img src={A+'logo.png'} alt="YONGXIN"/><p>专业门窗与遮阳驱动制造。</p></div><div><a href="#products">产品中心</a><a href="#about">关于甬欣</a><a href="#downloads">下载中心</a><a href="#news">公司动态</a><a href="#support">技术支持</a></div><div><a href={A+'yongxin-catalog-2026.pdf'} download>下载产品目录</a><a href="mailto:info@yxtubularmotor.com">联系甬欣</a><a href="https://wa.me/8613906681398" target="_blank" rel="noopener noreferrer">WhatsApp: +86 1390 668 1398</a><span>WeChat: +86 1390 668 1398</span><a href="#home">回到顶部 ↑</a></div></div><div className="wrap legal">© 2026 YONGXIN 甬欣机电 <span>品牌网站演示版 · 场景图片为视觉示意</span></div><div className="wrap"><LegalLinks lang={lang} onSettings={settings}/></div></footer>{cookieControls}
<a className="floatingWhatsapp" href="https://wa.me/8613906681398" target="_blank" rel="noopener noreferrer" aria-label={lang==='en'?'Chat with Yongxin on WhatsApp':'通过 WhatsApp 咨询甬欣'}><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z"/><path d="M8 7c0 5 4 9 9 9l1-3-3-1-1 2-4-4 2-1-1-3Z"/></svg><span>{lang==='en'?'Chat on WhatsApp':'WhatsApp 在线咨询'}</span></a><dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><button className="close" onClick={()=>dialog.current.close()} aria-label="关闭产品详情">关闭 ×</button>{selected&&<><p className="eyebrow">{selected.en}</p><h2>{selected.id==='motor'?'YX35S · Φ35 管状电机':selected.name}</h2><img className="dialogProduct" src={A+selected.img} alt={selected.name}/><p>{selected.desc}</p>{selected.id==='motor'?<><label>选择型号（AC 230V / 50Hz）<select value={model} onChange={e=>setModel(Number(e.target.value))}>{models.map((m,i)=><option value={i} key={m[0]}>{m[0]}</option>)}</select></label><dl>{[['额定扭矩',models[model][1]+' N·m'],['额定转速',models[model][2]+' rpm'],['额定功率',models[model][3]+' W'],['额定电流',models[model][4]+' A'],['运行时间','4 min'],['防护等级','IP44'],['最大圈数','39'],['L1 / L2','522 / 450 mm']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></>:null}<div className="dialogActions"><button className="button outline" onClick={()=>{setEnquiryProduct(selected.id==='motor'?models[model][0]:selected.en);dialog.current.close();document.getElementById('contact').scrollIntoView({behavior:'smooth'})}}>咨询此产品</button></div></>}</dialog></>,lang)}

const translations={"下载中心":"Downloads","公司动态":"News","管状电机": "Tubular motors", "窗帘电机": "Curtain motors", "控制系统": "Control systems", "配件": "Accessories", "交流与直流驱动，适配卷帘、遮阳篷与门窗应用。": "AC and DC drives for roller blinds, awnings, windows and doors.", "平稳开合，让日常的光影调节更加从容。": "Smooth curtain movement for effortless control of everyday light.", "遥控器、墙面控制与接收器，连接每一次操作。": "Remote controls, wall switches and receivers for intuitive operation.", "驱动轮、适配环与安装配件，完善驱动系统。": "Drive wheels, adapters and mounting accessories to complete your system.", "产品中心": "Products", "应用场景": "Applications", "关于甬欣": "About us", "技术支持": "Support", "联系我们": "Contact", "菜单": "Menu", "产品咨询": "Product enquiry", "精密驱动 · 智能生活": "PRECISION DRIVES · SMART LIVING", "精准驱动，": "Precision in motion.", "每一次开合。": "Every opening. Every close.", "交流与直流管状电机 · 窗帘电机 · 控制系统": "AC & DC tubular motors · Curtain motors · Controls", "查找适合的电机": "Find your motor", "产品分类": "Product categories", "精选产品 / FEATURED": "FEATURED PRODUCT", "Φ35 管状电机": "Φ35 tubular motor", "机械限位 · 紧凑设计": "Mechanical limits · Compact design", "以紧凑结构融入卷帘、斑马帘、天窗帘与投影幕。机械限位开关搭配外置开关或接收器，满足不同控制需求。": "A compact drive for roller blinds, zebra blinds, skylight blinds and projection screens. Mechanical limit switches work with an external switch or receiver for flexible control.", "电源规格": "Power supply", "防护等级": "Protection rating", "查看产品参数": "View specifications", "应用场景 / APPLICATIONS": "APPLICATIONS", "让光影，": "Light, on your terms.", "更自在。": "Comfort, every day.", "从室内窗帘到户外遮阳，": "From interior curtains to outdoor shading,", "为不同空间提供合适的驱动方案。": "find the right drive for every space.", "探索产品应用": "Explore applications", "卷帘与斑马帘": "Roller & zebra blinds", "窗帘与室内遮阳": "Curtains & interior shading", "遮阳篷与卷门": "Awnings & roller doors", "发现驱动方案 →": "Explore drives →", "找到你的驱动方案。": "Find your drive solution.", "下载完整样册 ↓": "Download catalogue (Chinese) ↓", "产品分类筛选": "Filter product categories", "全部产品": "All products", "搜索产品": "Search products", "搜索产品 / YX35S": "Search products / YX35S", "未找到相关产品。": "No matching products.", "查看全部产品": "View all products", "专注门窗与遮阳驱动，": "Dedicated to shading and door drives.", "让每一次开合更从容。": "Making every movement effortless.", "甬欣机电位于中国宁波，专注交流、直流管状电机与窗帘电机制造。产品应用于电动卷帘、遮阳篷、卷门及窗帘等场景，服务欧洲、美洲、中东、澳大利亚及亚洲市场。": "Based in Ningbo, China, Yongxin manufactures AC and DC tubular motors and curtain motors for roller blinds, awnings, roller doors and curtains, serving markets across Europe, the Americas, the Middle East, Australia and Asia.", "以专业制造与系统化质量管理，持续完善电机装配、综合测试与静音测试环节，为客户提供适合实际应用的驱动产品。": "Our manufacturing and quality management processes cover motor assembly, comprehensive testing and noise testing to deliver drives suited to real applications.", "从选型，到安装。": "From selection to installation.", "查看产品规格、接线说明与配套附件，": "Explore specifications, wiring instructions and accessories", "为你的项目找到合适的组合。": "to find the right combination for your project.", "01 / 产品资料": "01 / DOCUMENTATION", "2026 产品目录": "2026 product catalogue", "型号 · 技术参数 · 接线图 · 配件": "Models · Specifications · Wiring · Accessories", "打开样册 ↗": "Open catalogue (Chinese) ↗", "02 / 选型支持": "02 / PRODUCT SELECTION", "聊聊你的应用需求": "Tell us about your application", "告诉我们应用场景、电源与负载需求。": "Share your application, power supply and load requirements.", "联系甬欣 ↗": "Contact Yongxin ↗", "下一次开合，": "Your next project", "从这里开始。": "starts here.", "中国宁波 · 骆驼工业区骆兴西路 1 号": "No. 1 Luoxing West Road, Luotuo Industrial Zone, Ningbo, China", "邮编 315202": "Postal code 315202", "你的称呼": "Your name", "姓名 / 公司名称": "Name / Company", "电子邮箱": "Email address", "应用需求": "Project requirements", "例如：室内卷帘，230V 电源，需要了解可选型号。": "For example: indoor roller blinds, 230V supply. Please advise on suitable models.", "预览咨询内容": "Preview enquiry", "演示表单，不会向服务器提交数据。": "Demo form. Your information will not be submitted.", "咨询内容已填写完整。请通过上方邮箱联系甬欣；此演示不会发送邮件。": "Your enquiry is ready. Please contact Yongxin using the email above; this demo does not send emails.", "专业门窗与遮阳驱动制造。": "Specialists in door, window and shading drives.", "下载产品目录": "Download catalogue (Chinese)", "联系甬欣": "Contact Yongxin", "回到顶部 ↑": "Back to top ↑", "品牌网站演示版 · 场景图片为视觉示意": "Website demo · Scene images are illustrative", "关闭产品详情": "Close product details", "关闭 ×": "Close ×", "YX35S · Φ35 管状电机": "YX35S · Φ35 tubular motor", "选择型号（AC 230V / 50Hz）": "Select model (AC 230V / 50Hz)", "额定扭矩": "Rated torque", "额定转速": "Rated speed", "额定功率": "Rated power", "额定电流": "Rated current", "运行时间": "Running time", "最大圈数": "Maximum turns", "参数来源：2026 产品样册印刷页 16。其他电源规格请查看样册。": "Source: 2026 catalogue, printed page 16. See the catalogue for other power supply options.", "完整型号、配置与安装要求请查阅产品样册，或联系甬欣获取选型支持。": "See the product catalogue for models, configurations and installation requirements, or contact Yongxin for selection support.", "打开完整样册": "Open catalogue (Chinese)", "咨询此产品": "Enquire about this product", "甬欣首页": "Yongxin home", "YONGXIN 甬欣机电": "YONGXIN", "甬欣橙色管状电机场景渲染": "Illustration of a Yongxin orange tubular motor", "样册中的 YX35S 管状电机": "YX35S tubular motor from the catalogue", "配备卷帘的现代居住空间，应用示意": "Illustrative living space with roller blinds", "© 2026 YONGXIN 甬欣机电": "© 2026 YONGXIN"};
function localize(node,lang){if(lang!=="en")return node;if(typeof node==="string"){const key=node.trim();return translations[key]?node.replace(key,translations[key]):node;}if(Array.isArray(node))return React.Children.map(node,n=>localize(n,lang));if(!React.isValidElement(node))return node;const props={};for(const k of ["alt","placeholder","aria-label"])if(node.props[k])props[k]=localize(node.props[k],lang);if(node.props.children!==undefined)props.children=localize(node.props.children,lang);return React.cloneElement(node,props);}
