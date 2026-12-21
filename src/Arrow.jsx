const paths = {
  right:'M3 12H21 M15 6L21 12L15 18',
  out:'M5 19L19 5 M6 5H19V18',
  download:'M12 3V16 M6 10L12 16L18 10 M4 17V21H20V17',
  back:'M21 12H3 M9 6L3 12L9 18',
  up:'M12 21V3 M6 9L12 3L18 9',
  both:'M3 12H21 M8 7L3 12L8 17 M16 7L21 12L16 17',
  close:'M5 5L19 19 M19 5L5 19'
}
export default function Arrow({kind='right'}) {
  const size = {download:18,close:20}[kind] || 16
  return <svg className={'yxArrow '+kind} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]}/></svg>
}
