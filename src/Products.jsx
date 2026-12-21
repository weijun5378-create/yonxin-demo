import Arrow from './Arrow.jsx';
import "./series.css";
import {normalizeSearch as norm,applicationTerms} from './search.mjs';
import React,{useState,useRef,useEffect} from 'react';
const A=import.meta.env.BASE_URL+'assets/';
import motorImages from './motorImages.js';
const seriesInfo={
 'YX45E-B':{image:'yx45e-b.webp',summary:['Electronic limits · Parallel wiring','电子限位 · 并联布线'],
  description:['Wired motor with stall protection and group control. Set limits using the motor head button or the YR18 setting tool.','有线电机，支持堵转保护与群控。可通过电机头部按键或 YR18 设置器设置限位。']},
 YX45ML:{image:'yx45ml.webp',summary:['Mechanical limits · Clutch release','机械限位 · 离合释放'],
  description:['Clutch motor controlled by a switch or by a remote with an external receiver.','离合式电机，可通过开关控制，也可搭配外置接收器进行遥控。']}
};
const characteristics={
 S:['Standard','标准型'],SQ:['High speed','快速型'],SS:['Ultra-short body','超短型'],SL:['Quiet operation','静音型'],
 E:['Built-in receiver','内置接收'],R:['Built-in receiver','内置接收'],M:['Manual override','手动型'],
 RM:['Manual override · Built-in receiver','手动型 · 内置接收'],'RM-C':['Manual override · Built-in receiver · External 70 W LED','手动型 · 内置接收 · 外接 70W LED 灯']
};
function features(r,en){
 if(seriesInfo[r.series])return seriesInfo[r.series].summary[en?0:1];
 const code=r.series.slice(4).replace(/DC$/,'');
 const limit=code==='E'?['Electronic limits','电子限位']:['Mechanical limits','机械限位'];
 return [limit,characteristics[code]].map(pair=>pair[en?0:1]).join(' · ');
}
import specs from './specifications.json';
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
    "YX45S-60/8",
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
    "YX45R-60/8",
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
    "YX45E-60/8",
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
    "YX45M-60/8",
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
    "YX45RM-60/8",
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
    "YX45RM-C-60/8",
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
  ],
  "30": [
    "YX45E-B-10/15",
    "YX45E-B-10/26",
    "YX45E-B-20/15",
    "YX45E-B-20/26",
    "YX45E-B-30/15",
    "YX45E-B-40/15",
    "YX45E-B-50/12",
    "YX45E-B-60/9",
    "YX45E-B-70/9"
  ],
  "35": [
    "YX45ML-40/15",
    "YX45ML-50/12",
    "YX45ML-60/8",
    "YX45ML-70/9"
  ]
}).flatMap(([page,names])=>names.map(name=>{
 const series=name.slice(0,name.lastIndexOf('-'));
 const diameter=series.slice(2,4);
 const [torque,speed]=name.slice(series.length+1).split('/');
 const power=series.includes('DC')?'DC':'AC';
 return {diameter,name,page,series,power,torque,speed};
}));

const unique=(rows,key)=>[...new Set(rows.map(row=>row[key]))];
const uses={
 YX45S:'roller blinds roller shutters roller doors garage doors 卷帘 卷窗 卷门 车库门',
 YX45R:'roller blinds roller shutters roller doors garage doors 卷帘 卷窗 卷门 车库门'
};
const seriesNames=unique(catalogue,'series');
const exactSeries=q=>seriesNames.find(x=>norm(x)===norm(q));
const exactModel=q=>catalogue.find(r=>norm(r.name)===norm(q));
function matches(r,q){

 if(/^(ac|dc)$/i.test(q.trim()))return r.power===q.trim().toUpperCase();
 const terms=[r.series,r.name,'管状电机 tubular motors',r.power,r.power==='AC'?'交流电机':'直流电机',
  r.diameter+'mm','Φ'+r.diameter,r.torque+'Nm',r.torque+'N·m',r.speed+'rpm',features(r,true),features(r,false),
  r.series==='YX35S'?applicationTerms.motor:'',
  uses[r.series]||'',...(seriesInfo[r.series]?.description||[]),
  ...specs[r.name].flatMap(m=>[m.supply,m.ip,m.turns,m.watts&&m.watts+'W',m.current&&m.current+'A',m.minutes&&m.minutes+'min',m.duty,...(m.length||'').split('/').filter(Boolean).map(x=>x+'mm')].filter(Boolean))];
 return q.trim().split(/\s+/).every(word=>terms.some(term=>norm(term).includes(norm(word))));
}
function Options({label,values,value,change,format=x=>x,en}){
 return <div className="choice" role="group" aria-label={label}><strong>{label}</strong><div>
 {['',...values].map(v=><button key={v} aria-pressed={v===value} onClick={()=>change(v)}>{v?format(v):en?'All':'全部'}</button>)}
 </div></div>
}
function range(rows,key){
 const values=rows.map(m=>Number(m[key]));
 return [...new Set([Math.min(...values),Math.max(...values)])].join('–');
}
const preference=()=>innerWidth>=1440?'wide':innerWidth>=1024?'desktop':innerWidth>=768?'tablet':'phone';
function readView(){
 try{
  const view=localStorage.getItem('yx-view-'+preference());
  if(view==='list'||(view==='four'&&innerWidth>=1440))return view;
 }catch{}
 return 'grid';
}
function ViewIcon({count}){
 const size=18/count;
 return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
 {count?Array.from({length:count*count},(_,i)=><rect key={i} x={4+i%count*size} y={4+Math.floor(i/count)*size} width={size-2} height={size-2} rx=".45"/>)
 :<path d="M3 5h3m3 0h12M3 12h3m3 0h12M3 19h3m3 0h12"/>}
 </svg>
}
function Results({groups,others,rows,params,setParams,en,exact,url,localize,reset}){
 const t=(a,b)=>en?a:b;
 const [view,setView]=useState(readView);
 const [width,resize]=useState(innerWidth);
 const trigger=useRef(null);
 const cards=[...groups.map(id=>({id,items:catalogue.filter(m=>m.series===id)})),...others];
 const active=cards.find(c=>c.id===(params.get('detail')||params.get('featured')));
 useEffect(()=>{
  function adapt(){resize(innerWidth);setView(readView())}
  addEventListener('resize',adapt);
  return ()=>removeEventListener('resize',adapt);
 },[]);
 function choose(mode){
  setView(mode);
  try{localStorage.setItem('yx-view-'+preference(),mode)}catch{}
 }
 function open(c,e){
  trigger.current=e.currentTarget;
  const next=new URLSearchParams(params);
  next.set('detail',c.id);
  history.pushState({drawer:true},'',url('products/?'+next));
  setParams(next)
 }
 function close(){
  if(history.state?.drawer){history.back();return}
  const next=new URLSearchParams(params);
  if(next.has('featured'))next.set('series',next.get('featured'));
  next.delete('featured');next.delete('detail');
  history.replaceState(null,'',url('products/'+(next.size?'?'+next:'')));
  setParams(next)
 }
 const count=width>=1024?3:width>=768?2:1;
 const modes=[['grid',count,t(count+'-column grid',count+' 列网格')],...(width>=1440?[['four',4,t('4-column grid','4 列网格')]]:[]),['list',0,t('Compact list','紧凑列表')]];
 const name=c=>c.items?c.id:localize(c.name,en?'en':'zh');
 const image=c=>c.items?(seriesInfo[c.id]?A+seriesInfo[c.id].image:motorImages[c.items[0].page]):A+c.img;
 return <>
 <div className="totals"><span role="status">
 {(groups.length>0||!others.length)&&t(groups.length+' series / '+rows.length+' models','共 '+groups.length+' 个系列 / '+rows.length+' 个型号')}
 {!!others.length&&<>{groups.length>0?' · ':''}{t(others.length+' product groups',others.length+' 个产品类别')}</>}
 </span><button className="textLink" onClick={reset}>{t('Reset filters','重置筛选')}</button>
 <div className="yxViews" role="group" aria-label={t('View','浏览模式')}>
 {modes.map(([mode,n,label])=><button key={mode} title={label} aria-label={label} aria-pressed={mode===view} onClick={()=>choose(mode)}><ViewIcon count={n}/></button>)}
 </div></div>
 <div className={'yxResults '+view}>
 {cards.map(c=>{
 const r=c.items?.[0];
 return <button type="button" className={'yxCard'+(r?'':' other')} aria-haspopup="dialog" key={c.id} onClick={e=>open(c,e)}>
 <span className="yxImage"><img loading="lazy" src={image(c)} alt=""/></span>
 <strong>{name(c)}</strong>
 {r&&<span className="yxMeta">{r.power} · Φ{r.diameter} mm</span>}
 <span className="yxFeature">{r?features(r,en):localize(c.desc,en?'en':'zh')}</span>
 {r&&[['torque',t('Rated torque','额定扭矩'),'N·m'],['speed',t('Rated speed','额定转速'),'rpm']].map(([k,label,unit])=>
 <span key={k} className="yxRange"><span>{label}</span>{range(c.items,k)} {unit}</span>)}
 <span className="yxAction">{r&&view!=='list'?t('Models & specifications','查看型号及参数'):t('Details','查看详情')} <Arrow kind="right"/></span>
 </button>
 })}
 </div>
 {!cards.length&&<p className="empty">{t('No matching products. Try resetting the filters.','未找到相关产品，请尝试重置筛选。')}</p>}
 {active&&<Drawer key={active.id} card={active} title={name(active)} image={image(active)} desc={active.desc&&localize(active.desc,en?'en':'zh')} {...{en,exact,url,close,trigger}}/>}
 </>
}
const fields=[
 ['torque','Rated Torque','额定扭矩','N·m'],
 ['speed','Rated Speed','额定转速','rpm'],
 ['watts','Rated Power','额定功率','W'],
 ['current','Rated Current','额定电流','A'],
 ['voltage','Rated Voltage','额定电压','V'],
 ['minutes','Running Time','运行时间','min'],
 ['duty','Continuous Working Time','连续工作时间','min'],
 ['ip','Protection Class','防护等级','IP'],
 ['turns','Max. Turns','最大转数','turn'],
 ['length','L1/L2','产品长度 L1/L2','mm']
];
function TechnicalTable({rows,en,exact,quote}){
 const t=(a,b)=>en?a:b;
 const records=rows.flatMap(row=>specs[row.name].map(values=>({...row,...values})));
 const supplies=['AC 230V / 50Hz','AC 120V / 60Hz','DC 12V','pending'].filter(s=>records.some(r=>r.supply===s));
 const [supply,choose]=useState(()=>records.find(r=>r.name===exact)?.supply||supplies[0]);
 const [hover,setHover]=useState(null);
 const [overflow,setOverflow]=useState(false);
 const wrap=useRef(null);
 const cols=records.filter(r=>r.supply===supply);
 const label=s=>s==='pending'?t('Supply pending verification','供电待核实'):s;
 useEffect(()=>{
  const el=wrap.current;
  const measure=()=>setOverflow(el.scrollWidth>el.clientWidth+1);
  const observer=new ResizeObserver(measure);
  observer.observe(el);measure();
  const target=el.querySelector('thead .target');
  el.scrollLeft=target?Math.max(0,target.offsetLeft-el.querySelector('th').offsetWidth-8):0;
  return ()=>observer.disconnect();
 },[supply,exact]);
 const attrs=m=>({
  className:m.name===exact?'target':hover===m.name?'lit':'',
  onMouseEnter:()=>setHover(m.name)
 });
 return <section className="yxSpecs">
 <h3>{t('Technical Specifications','技术参数')}</h3>
 {supplies.length===1?<strong>{label(supply)}</strong>:
 <div role="group" aria-label={t('Power supply','电源规格')}>{supplies.map(s=>
  <button key={s} aria-pressed={s===supply} onClick={()=>{choose(s);setHover(null)}}>{label(s)}</button>)}</div>}
 {supply==='pending'&&<p>{t('Additional electrical and dimensional specifications are pending verification.','电气参数及尺寸待核实。')}</p>}
 {overflow&&<small>{t('Scroll horizontally to compare models','左右滑动比较型号')} <Arrow kind="both"/></small>}
 <div className="yxScroll" ref={wrap} tabIndex={overflow?0:undefined} role="region" aria-label={label(supply)}>
 <table aria-label={rows[0].series+' · '+label(supply)} onMouseLeave={()=>setHover(null)}>
 <thead><tr><th scope="row">{t('Model','产品型号')}</th>
 {cols.map(m=><th key={m.name} scope="col" {...attrs(m)}>{m.name}</th>)}</tr></thead>
 <tbody>{fields.filter(([key])=>cols.some(m=>m[key]!=null)).map(([key,a,b,unit])=>
 <tr key={key}><th scope="row">{t(a,b)} ({unit})</th>
 {cols.map(m=><td key={m.name} {...attrs(m)}>{m[key]??'—'}</td>)}</tr>)}</tbody>
 <tfoot><tr><th scope="row">{t('Actions','操作')}</th>
 {cols.map(m=><td key={m.name} {...attrs(m)}><a href={quote(m.name,supply)} aria-label={t('Enquire about ','询价 ')+m.name+' '+label(supply)}>{t('Enquire','询价')} <Arrow kind="out"/></a></td>)}</tr></tfoot>
 </table></div></section>
}

function Drawer({card,title,image,desc,en,exact,url,close,trigger}){
 const rows=card.items,r=rows?.[0],panel=useRef(null);

 const t=(a,b)=>en?a:b;
 const quote=(name,supply)=>url('contact/?'+new URLSearchParams(r?{series:r.series,...(name?{product:name,voltage:supply.split(" / ")[0],frequency:supply.split(" / ")[1]||""}:{})}:{product:title}));
 React.useLayoutEffect(()=>{
  const node=panel.current,button=trigger.current;
  const y=window.scrollY;
  node.showModal();
  const target=node.querySelector('.target');
  if(target)node.scrollTop=Math.max(0,node.querySelector('.yxSpecs').offsetTop-node.querySelector('.yxHead').offsetHeight-10);
  return ()=>{
   node.close();
   button?.focus({preventScroll:true});
   window.scrollTo({top:y,behavior:'instant'});
  }
 },[]);
 return <dialog className="yxDrawer" ref={panel} aria-labelledby="yxTitle" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===panel.current&&e.clientX<panel.current.getBoundingClientRect().left)close()}}>
 <div className="yxHead"><h2 id="yxTitle">{title}</h2><button onClick={close} aria-label={t('Close','关闭')}>{t('Close','关闭')} <Arrow kind="close"/></button></div>
 <div className="yxBody">
 <div className={'yxImage'+(r?'':' other')}><img src={image} alt={title}/></div>
 {r?<><h3>Φ{r.diameter} {t('Tubular motor','管状电机')}</h3>
 <p>{features(r,en)}</p>
 <p>{seriesInfo[r.series]?seriesInfo[r.series].description[en?0:1]:r.series==='YX35S'?t('Compact drive for roller blinds, zebra blinds, skylight shades and projection screens.','紧凑型驱动，适用于卷帘、斑马帘、天窗帘与投影幕。'):t('Rated torque: ','额定扭矩 ')+range(rows,'torque')+' N·m · '+t('Rated speed: ','额定转速 ')+range(rows,'speed')+' rpm'}</p>
 <p>{t('Supply','供电')} · {r.power}　{t('Diameter','管径')} · {r.diameter} mm</p>
<TechnicalTable {...{rows,en,exact,quote}}/>
 </>:<p>{desc}</p>}
 <a className="button" href={quote()}>{r?t('Enquire about series','咨询该系列'):t('Enquire about this product','咨询此产品')}<Arrow kind="right"/></a>
 </div></dialog>
}
export default function Products({lang,localize,families,url}){
 const en=lang==='en',t=(a,b)=>en?a:b;
 const [params,setParams]=useState(()=>new URLSearchParams(location.search));

 useEffect(()=>{
  const back=()=>setParams(new URLSearchParams(location.search));
  addEventListener('popstate',back);return ()=>removeEventListener('popstate',back);
 },[]);
 function update(changes,reset=false){
  if(!reset&&changes.q===undefined&&exactModel(params.get('q')||''))changes.q='';
  const next=new URLSearchParams(reset?'':params);
  next.delete('featured');
  for(const [key,value] of Object.entries(changes))value?next.set(key,value):next.delete(key);
  const href=url('products/')+(next.size?'?'+next:'');
  if(location.pathname+location.search!==href)history.pushState(null,'',href);
  setParams(next);
 }
 const q=params.get('q')||'',exact=exactModel(q)?.name;
 const namedSeries=exactSeries(q);
 const featured=params.get('featured')==='YX35S';
 const category=families.some(f=>f.id===params.get('category'))?params.get('category'):'all';
 const tubular=category==='motor';
 const supplies=unique(catalogue,'power');
 const power=tubular&&supplies.includes(params.get('power'))?params.get('power'):'';
 const powered=catalogue.filter(m=>!power||m.power===power);
 const diameters=unique(powered,'diameter');
 const diameter=tubular&&diameters.includes(params.get('diameter'))?params.get('diameter'):'';
 const sized=powered.filter(m=>!diameter||m.diameter===diameter);
 const seriesList=unique(sized,'series');
 const series=featured?'YX35S':tubular&&seriesList.includes(params.get('series'))?params.get('series'):'';
 const rows=exact?catalogue.filter(m=>m.name===exact)
  :(tubular||category==='all')?sized.filter(m=>(!series||series===m.series)&&(namedSeries?m.series===namedSeries:matches(m,q))):[];
 const groups=unique(rows,'series');
 const others=families.filter(f=>!/^(ac|dc)$/i.test(q.trim())&&f.id!=='motor'&&(category==='all'||category===f.id)&&q.trim().split(/\s+/).every(w=>norm([f.name,f.en,f.desc,applicationTerms[f.id]].join(' ')).includes(norm(w))));
 const pickCategory=id=>update({category:id==='all'?'':id},true);
 function search(value){
  const override=exactModel(value)||exactSeries(value);
  update({q:value},!!override);
 }
 return localize(<section id="products" className="products wrap">
 <div className="sectionHeading"><div><p className="eyebrow">PRODUCT COLLECTION</p><h2>找到你的驱动方案。</h2></div></div>
 <div className="filters"><div role="group" aria-label="产品分类筛选">{[{id:'all',name:'全部产品'},...families].map(f=>
 <button key={f.id} aria-pressed={category===f.id} className={category===f.id?'active':''} onClick={()=>pickCategory(f.id)}>{f.name}</button>)}</div>
 <input type="search" aria-label="搜索产品" placeholder={t('Model, application or specification','搜索型号、应用或参数')} value={q} onChange={e=>search(e.target.value)}/>
 {q&&<button className="searchClear" onClick={()=>search('')}>{t('Clear search','清除搜索')}</button>}</div>
 {tubular&&<>
 <Options en={en} label={t('Supply','电源类型')} values={supplies} value={power} format={p=>p+t(' motors',p==='AC'?' 交流电机':' 直流电机')} change={power=>update({power,diameter:'',series:''})}/>
 <Options en={en} label={t('Diameter','电机管径')} values={diameters} value={diameter} format={d=>'Φ'+d+' mm'} change={diameter=>update({diameter,series:''})}/>
 <Options en={en} label={t('Series','产品系列')} values={seriesList} value={series} change={series=>update({series})}/>
 </>}
 <Results {...{groups,others,rows,params,setParams,en,exact,url,localize}} reset={()=>update({},true)}/>
 </section>,lang)
}
