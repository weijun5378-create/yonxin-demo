import {normalizeSearch,searchProducts} from './search.mjs';
import React,{useState,useRef,useEffect} from 'react';
const A=import.meta.env.BASE_URL+'assets/';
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
export default function Products({lang,localize,families,url}){
 const initial=new URLSearchParams(location.search).get('category');
 const [filter,setFilter]=useState(families.some(f=>f.id===initial)?initial:'all');
 const [query,setQuery]=useState(''),[selected,setSelected]=useState(null),[model,setModel]=useState(0);
 const dialog=useRef();
 const enquire=name=>location.assign(url('contact/?product='+encodeURIComponent(name)));
 function changeFilter(id){
   setFilter(id);
   history.replaceState(null,'',url('products/'+(id==='all'?'':'?category='+id)));
 }
const show=(item)=>{setSelected(item);setModel(item.modelIndex??0);dialog.current.showModal()};
const searching=query.trim().length>0;
const results=searching?searchProducts(families,models,query,filter):families.filter(x=>filter==='all'||x.id===filter);
const [series,setSeries]=useState('');
const visible=results.filter(x=>x.id!=='motor');
const matches=['all','motor'].includes(filter)?catalogue.filter(r=>results.some(x=>x.modelName===r.name)||query.trim().split(/\s+/).every(t=>
 normalizeSearch([r.name,features(r,true),features(r,false),r.power,r.power==='DC'?'直流':'交流',r.torque+'Nm',r.speed+'rpm',r.name.slice(2,4)+'mm','管状电机 tubular motor'].join(' ')).includes(normalizeSearch(t)))):[];
const listed=matches.filter(r=>!series||series===r.series);
const count=new Set([...(series?[]:visible).map(v=>v.modelName||v.id),...listed.map(r=>r.name)]).size;
const en=lang==='en';
return localize(<><section id="products" className="products wrap"><div className="sectionHeading"><div><p className="eyebrow">PRODUCT COLLECTION</p><h2>找到你的驱动方案。</h2></div></div><div className="filters"><div role="group" aria-label="产品分类筛选">{[{id:'all',name:'全部产品'},...families].map(f=><button key={f.id} aria-pressed={filter===f.id} className={filter===f.id?'active':''} onClick={()=>{setSeries('');changeFilter(f.id)}}>{f.name}</button>)}</div><input type="search" aria-label="搜索产品" placeholder={lang==='en'?'Model, application or specification':'搜索型号、应用或参数'} value={query} onChange={e=>{setSeries('');setQuery(e.target.value)}}/>{query&&<button className="searchClear" onClick={()=>{setSeries('');setQuery('')}}>{lang==='en'?'Clear':'清除'}</button>}</div><p className="searchSummary" role="status" aria-live="polite">{searching?(lang==='en'?`${count} matching results`:`找到 ${count} 项结果`):(lang==='en'?'Search listed models, applications or specifications, e.g. YX35S-10/17, roller or 230V.':'支持搜索已录入型号、应用或参数，例如 YX35S-10/17、卷帘、230V。')}</p>{!!matches.length&&<div style={{marginTop:32}}>
<label>{en?'Motor series':'电机系列'}　<select style={{padding:10,borderRadius:8}} value={series} onChange={e=>setSeries(e.target.value)}>
<option value="">{en?'All series':'全部系列'}</option>
{[...new Set(matches.map(r=>r.series))].map(v=><option key={v}>{v}</option>)}</select>　{listed.length} {en?'models':'个型号'}</label>
<MotorCards key={JSON.stringify([filter,query,series])} items={listed} en={en} enquire={enquire}/></div>}
{!series&&visible.length>0&&<div className="productGrid">{visible.map(f=><button className="productCard" key={f.resultId||f.id} onClick={()=>show(f)}><div><img src={A+f.img} alt={f.name}/></div><small>{f.en}</small><h3>{f.modelName||f.name}<span aria-hidden="true">↗</span></h3>{f.spec&&<p>{f.spec}</p>}<p>{f.desc}</p></button>)}</div>}{!count&&<div className="empty">未找到相关产品。<button onClick={()=>{setSeries('');setQuery('');setFilter('all')}}>查看全部产品</button></div>}</section>{!searching&&(filter==='all'||filter==='motor')&&<section className="featured wrap"><div className="productStage"><img src={A+'motor.png'} alt="样册中的 YX35S 管状电机"/><small>YONGXIN · YX35S</small></div><div className="featureCopy"><p className="eyebrow">精选产品 / FEATURED</p><h2 className="modelName">YX35S</h2><div className="greenRule"/><h3>Φ35 管状电机</h3><p className="featureLead">机械限位 · 紧凑设计</p><p className="muted">以紧凑结构融入卷帘、斑马帘、天窗帘与投影幕。机械限位开关搭配外置开关或接收器，满足不同控制需求。</p><div className="specs"><div><small>电源规格</small><strong>230V / 50Hz</strong></div><div><small>防护等级</small><strong>IP44</strong></div></div><button className="button" onClick={()=>show(families[0])}>查看产品参数 <span aria-hidden="true">→</span></button></div></section>}<dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><button className="close" onClick={()=>dialog.current.close()} aria-label="关闭产品详情">关闭 ×</button>{selected&&<><p className="eyebrow">{selected.en}</p><h2>{selected.id==='motor'?'YX35S · Φ35 管状电机':selected.name}</h2><img className="dialogProduct" src={A+selected.img} alt={selected.name}/><p>{selected.desc}</p>{selected.id==='motor'?<><label>选择型号（AC 230V / 50Hz）<select value={model} onChange={e=>setModel(Number(e.target.value))}>{models.map((m,i)=><option value={i} key={m[0]}>{m[0]}</option>)}</select></label><dl>{[['额定扭矩',models[model][1]+' N·m'],['额定转速',models[model][2]+' rpm'],['额定功率',models[model][3]+' W'],['额定电流',models[model][4]+' A'],['运行时间','4 min'],['防护等级','IP44'],['最大圈数','39'],['L1 / L2','522 / 450 mm']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></>:null}<div className="dialogActions"><button className="button outline" onClick={()=>{enquire(selected.id==='motor'?models[model][0]:selected.en);dialog.current.close();}}>咨询此产品</button></div></>}</dialog></>,lang)}