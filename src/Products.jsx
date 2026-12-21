import "./series.css";
import {normalizeSearch as norm,applicationTerms} from './search.mjs';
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
 const diameter=series.slice(2,4);
 const [torque,speed]=name.slice(series.length+1).split('/');
 const power=series.includes('DC')?'DC':'AC';
 return {diameter,name,page,series,power,torque,speed};
}));

const unique=(rows,key)=>[...new Set(rows.map(row=>row[key]))];
const extra=new Map(models.map(row=>[row[0],row]));
const seriesNames=unique(catalogue,'series');
const exactSeries=q=>seriesNames.find(x=>norm(x)===norm(q));
const exactModel=q=>catalogue.find(r=>norm(r.name)===norm(q));
function matches(r,q){
 const spec=extra.get(r.name);
 if(/^(ac|dc)$/i.test(q.trim()))return r.power===q.trim().toUpperCase();
 const terms=[r.series,r.name,'管状电机 tubular motors',r.power,r.power==='AC'?'交流电机':'直流电机',
  r.diameter+'mm','Φ'+r.diameter,r.torque+'Nm',r.torque+'N·m',r.speed+'rpm',features(r,true),features(r,false),
  r.series==='YX35S'?applicationTerms.motor:'',
  spec?'230V 50Hz IP44 '+spec[3]+'W '+spec[4]+'A 4min 39 522mm 450mm':''];
 return q.trim().split(/\s+/).every(word=>terms.some(term=>norm(term).includes(norm(word))));
}
function Options({label,values,value,change,format=x=>x,en}){
 return <div className="choice" role="group" aria-label={label}><strong>{label}</strong><div>
 {['',...values].map(v=><button key={v} aria-pressed={v===value} onClick={()=>change(v)}>{v?format(v):en?'All':'全部'}</button>)}
 </div></div>
}
function Series({rows,en,focus,exact,url}){
 const r=rows[0],ref=useRef(null);
 const range=key=>{
   const values=rows.map(m=>Number(m[key]));
   return [...new Set([Math.min(...values),Math.max(...values)])].join('–');
 };
 const [open,setOpen]=useState(focus);
 const [detail,setDetail]=useState('');
 const t=(a,b)=>en?a:b;
 const quote=name=>url('contact/?'+new URLSearchParams({series:r.series,...(name?{product:name}:{})}));
 useEffect(()=>{
  if(focus){
   setOpen(true);
   const frame=requestAnimationFrame(()=>ref.current?.querySelector(exact?'.target':'table')?.scrollIntoView({block:'center',behavior:'instant'}));
   return ()=>cancelAnimationFrame(frame);
  }
 },[focus,exact]);
 return <article className="motorRow" ref={ref}>
 <div className="featured"><div className="productStage">
 <img loading="lazy" src={motorImages[r.page]} alt={r.series}/><small>YONGXIN · {r.series}</small></div>
 <div className="featureCopy"><p className="eyebrow">{r.power} · {t('TUBULAR MOTORS','管状电机')}</p>
 <h2 className="modelName">{r.series}</h2><div className="greenRule"/>
 <h3>Φ{r.diameter} {t('Tubular motor','管状电机')}</h3><p className="featureLead">{features(r,en)}</p>
 <p className="muted">{r.series==='YX35S'?t('Compact drive for roller blinds, zebra blinds, skylight shades and projection screens.','紧凑型驱动，适用于卷帘、斑马帘、天窗帘与投影幕。'):t(
  'Rated torque: '+range('torque')+' N·m. Rated speed: '+range('speed')+' rpm.',
  '额定扭矩 '+range('torque')+' N·m，额定转速 '+range('speed')+' rpm。')}</p>
 <div className="specs"><div><small>{t('Supply','供电')}</small><strong>{r.power}</strong></div>
 <div><small>{t('Diameter','管径')}</small><strong>{r.diameter} mm</strong></div></div>
 <div className="seriesActions"><button className="button" aria-expanded={open} onClick={()=>setOpen(!open)}>
 {open?t('Hide models ↑','收起型号 ↑'):t('Models & specifications ↓','查看全部型号及参数 ↓')}</button>
 <a className="textLink" href={quote()}>{t('Enquire about series →','咨询该系列 →')}</a></div></div></div>
 {open&&<div className="comparison"><table aria-label={r.series}>
 <thead><tr>{(en?['Model','Rated torque','Rated speed','Actions']:['产品型号','额定扭矩','额定转速','操作']).map(x=><th key={x}>{x}</th>)}</tr></thead>
 <tbody>{rows.map(m=>{
 const spec=extra.get(m.name);
 return <React.Fragment key={m.name}><tr className={exact===m.name?'target':''}>
 <th scope="row">{m.name}</th><td>{m.torque} N·m</td><td>{m.speed} rpm</td>
 <td><button aria-expanded={detail===m.name} onClick={()=>setDetail(detail===m.name?'':m.name)}>{t('Specs','参数')} {detail===m.name?'−':'+'}</button>
 <a href={quote(m.name)}>{t('Enquire','询价')} ↗</a></td></tr>
 {detail===m.name&&<tr><td colSpan="4"><div className="extra">
 {[ [t('Diameter','管径'),m.diameter+' mm'],[t('Supply','供电'),m.power], [t('Features','特点'),features(m,en)],
 ...(spec?[[t('Voltage / frequency','电压 / 频率'),'230V / 50Hz'],[t('Power','功率'),spec[3]+' W'],[t('Current','电流'),spec[4]+' A'],
 [t('Protection','防护等级'),'IP44'],[t('Running time','运行时间'),'4 min'],[t('Maximum turns','最大圈数'),'39'],['L1 / L2','522 / 450 mm']]:[])].map(([k,v])=><span key={k}>{k} · {v}</span>)}
 </div></td></tr>}</React.Fragment>})}</tbody></table></div>}
 </article>
}
export default function Products({lang,localize,families,url}){
 const en=lang==='en',t=(a,b)=>en?a:b;
 const [params,setParams]=useState(()=>new URLSearchParams(location.search));
 const [selected,select]=useState(null),dialog=useRef();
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
 <div className="totals"><span role="status">{(tubular||category==='all')&&t(groups.length+' series / '+rows.length+' models','共 '+groups.length+' 个系列 / '+rows.length+' 个型号')}
 {!!others.length&&(category==='all'?' · ':'')+t(others.length+' product groups',others.length+' 个产品类别')}</span>
 <button className="textLink" onClick={()=>update({},true)}>{t('Reset filters','重置筛选')}</button></div>
 {groups.map(id=><Series key={id} rows={exact?catalogue.filter(m=>m.series===id):rows.filter(m=>m.series===id)} en={en} url={url} exact={exact} focus={featured||!!exact}/>)}
 {!!others.length&&<div className="productGrid">{others.map(f=><button className="productCard" key={f.id} onClick={()=>{select(f);dialog.current.showModal()}}><div><img src={A+f.img} alt={f.name}/></div><small>{f.en}</small><h3>{f.name}<span>↗</span></h3><p>{f.desc}</p></button>)}</div>}
 {!groups.length&&!others.length&&<p className="empty">{t('No matching products. Try resetting the filters.','未找到相关产品，请尝试重置筛选。')}</p>}
 <dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><button className="close" onClick={()=>dialog.current.close()} aria-label="关闭产品详情">关闭 ×</button>
 {selected&&<><p className="eyebrow">{selected.en}</p><h2>{selected.name}</h2><img className="dialogProduct" src={A+selected.img} alt={selected.name}/><p>{selected.desc}</p><a className="button outline" href={url('contact/?product='+encodeURIComponent(en?selected.en:selected.name))}>咨询此产品</a></>}</dialog>
 </section>,lang)
}
