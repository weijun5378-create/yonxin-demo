import React from 'react';
const A=import.meta.env.BASE_URL+'assets/';
export function FactoryDetails({lang}){
 const t=(en,zh)=>lang==='en'?en:zh;
 const photos=[['production','Motor assembly lines','电机生产线'],['assembly','Assembly workshop','装配车间'],['testing','Integrated testing equipment','综合测试设备'],['test-bench','Test bench','测试台'],['noise-test','Noise testing','静音测试'],['warehouse','Warehouse','仓储'],['shipping','Shipping','发货']];
 return <section className="factoryDetails wrap" aria-label={t('Factory and quality','工厂与质量')}><div className="companyStats"><div><strong>2006</strong><span>{t('Established','成立年份')}</span></div><div><strong>70</strong><span>{t('Employees','员工人数')}</span></div><div><strong>Ningbo</strong><span>{t('Manufacturing location, China','中国宁波 · 制造基地')}</span></div></div><figure className="factoryBanner"><img src={A+'factory.webp'} loading="lazy" alt={t('Yongxin factory exterior from the company catalogue','画册中的甬欣厂房外观')}/><figcaption>{t('Our factory in Ningbo','宁波工厂')}</figcaption></figure><div className="sectionHeading"><div><p className="eyebrow">MANUFACTURING & QUALITY</p><h2>{t('Inside our factory.','走进甬欣工厂。')}</h2></div></div><p className="sectionIntro">{t('Explore the assembly, testing, storage and shipping facilities featured in our company catalogue.','了解公司画册展示的装配、测试、仓储及发货环节。')}</p><div className="factoryGrid">{photos.map(([file,en,zh])=><figure key={file}><img src={A+file+'.webp'} loading="lazy" alt={t(en,zh)}/><figcaption>{t(en,zh)}</figcaption></figure>)}</div><div className="qualityPanel"><h3>{t('Assembly and testing','装配与测试')}</h3><p>{t('The catalogue documents motor assembly lines, integrated test instruments, test benches and noise testing. Contact our team for model-specific inspection requirements and technical documentation.','画册展示了电机装配线、综合测试设备、测试台和静音测试环节。具体型号的检验要求及技术资料，请联系团队获取。')}</p><a className="textLink" href={import.meta.env.BASE_URL+"contact/"}>{t('Discuss quality requirements ↗','咨询质量要求 ↗')}</a></div></section>
}
export function DownloadCenter({lang}){const en=lang==='en';return <section id="downloads" className="downloadCenter wrap"><p className="eyebrow">DOWNLOAD CENTER</p><h2>{en?'Product resources, in one place.':'产品资料，集中下载。'}</h2><p className="sectionIntro">{en?'Find model specifications, wiring diagrams and accessories in our product catalogue.':'在产品目录中查看型号参数、接线图及配件资料。'}</p><article className="downloadCard"><div className="pdfBadge">PDF</div><div><h3>{en?'2026 product catalogue':'2026 产品目录'}</h3><p>{en?'Chinese catalogue · 66.1 MB · Full edition':'中文版 · 66.1 MB · 完整版'}</p></div><div className="downloadActions"><a className="button" href={A+'yongxin-catalog-2026.pdf'} download>{en?'Download PDF ↓':'下载 PDF ↓'}</a><a className="textLink" href={A+'yongxin-catalog-2026.pdf'} target="_blank" rel="noreferrer">{en?'Preview ↗':'在线预览 ↗'}</a></div></article></section>}
export const updates = [{
  slug:'bilingual-website',
  date:'2026-11-17',
  category:['WEBSITE UPDATE','网站更新'],
  title:['Explore our bilingual website','中英文网站已更新'],
  body:['Switch between English and Chinese, search listed motor models and contact our team directly on WhatsApp.','支持中英文切换、已录入电机型号检索，以及通过 WhatsApp 直接联系团队。']
}];

export function CompanyNews({lang,home,slug}){
 const en=lang==='en', index=en?0:1;
 const list=slug?updates.filter(post=>post.slug===slug):home?updates.slice(0,3):updates;
 const news=import.meta.env.BASE_URL+'news/';
 return <section id="news" className="companyNews wrap">
 <p className="eyebrow">COMPANY NEWS</p>
 {slug?<a className="textLink" href={news}>{en?'← All news':'← 全部动态'}</a>:<h2>{en?'Updates from Yongxin.':'甬欣动态。'}</h2>}
 {list.map(post=><article className="newsCard" key={post.slug}>
 <time dateTime={post.date}>{post.date.replaceAll('-','.')}</time>
 <span>{post.category[index]}</span><h3>{post.title[index]}</h3>
 {(!home||slug)&&<p>{post.body[index]}</p>}
 {slug?<a className="textLink" href={import.meta.env.BASE_URL+"products/"}>{en?'Explore products ↗':'浏览产品 ↗'}</a>
 :<a className="textLink stretched" href={news+post.slug+'/'}>{en?'Read more ↗':'阅读全文 ↗'}</a>}
 </article>)}
 {home?<a className="textLink" href={news}>{en?'All news ↗':'全部动态 ↗'}</a>:<div className="companySocial"><h3>{en?'Stay in touch':'与甬欣保持联系'}</h3><a href="https://wa.me/8613906681398" target="_blank" rel="noopener noreferrer"><ContactIcon type="whatsapp"/><span>WhatsApp ↗</span></a><a href={import.meta.env.BASE_URL+"contact/"}><ContactIcon type="wechat"/><span>{en?'WeChat contact ↗':'微信联系 ↗'}</span></a><a href="mailto:info@yxtubularmotor.com"><ContactIcon type="email"/><span>Email ↗</span></a></div>}</section>}

function ContactIcon({type}){return <svg className="contactChannelIcon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">{type==='email'?<g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/></g>:type==='wechat'?<><path fill="currentColor" d="M9.2 3C4.7 3 1 5.9 1 9.5c0 2 1.1 3.8 3 5l-.7 2.4 2.8-1.4c.9.3 1.9.5 3 .5.3 0 .6 0 .9-.1a6.2 6.2 0 0 1-.8-3c0-3.6 3.4-6.5 7.6-6.5h.3C15.8 4.4 12.8 3 9.2 3Z"/><path fill="currentColor" d="M23 13c0-2.9-2.8-5.2-6.3-5.2s-6.3 2.3-6.3 5.2 2.8 5.2 6.3 5.2c.8 0 1.6-.1 2.4-.4l2.3 1.2-.6-2c1.4-1 2.2-2.4 2.2-4Z"/><g fill="white"><circle cx="6" cy="8" r="1"/><circle cx="11.7" cy="8" r="1"/><circle cx="14.5" cy="12" r=".8"/><circle cx="19" cy="12" r=".8"/></g></>:<g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z"/><path d="m8 7 2-.5 1.2 2.8-1.4 1.1a8 8 0 0 0 3.7 3.7l1.1-1.4 2.8 1.2-.5 2C12 17 7 12 8 7Z"/></g>}</svg>}
