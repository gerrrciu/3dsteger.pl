// Paste the two generated HitWebCounter image URLs here.
const counters = { general: '', qr: '' }

function fromQR(url) {
  return /^\/instrukcje(?:\/index\.html|\/)?$/.test(url.pathname)
    && url.searchParams.get('qr') === '1'
}

const qrVisit = fromQR(new URL(window.location.href))
  && performance.getEntriesByType('navigation')[0]?.type !== 'reload'

const labels = {
  pl: ['Odwiedziny', 'Wejścia z QR'],
  en: ['Visits', 'QR visits'],
  cs: ['Návštěvy', 'Návštěvy přes QR'],
  sk: ['Návštevy', 'Návštevy cez QR'],
  hu: ['Látogatások', 'QR-kódos látogatások']
}

export default function Counters({lang}) {
  const sources = [counters.general, qrVisit && counters.qr]
  if (!sources.some(Boolean)) return null
  return <div style={{display:'flex', justifyContent:'center', flexWrap:'wrap', gap:20, padding:'16px 5%', fontSize:12}}>
    {sources.map((src,i)=>src && <a key={i} href="https://www.hitwebcounter.com/" target="_blank" rel="noreferrer"
      style={{display:'inline-flex', alignItems:'center', gap:10}}>
      {labels[lang][i]}
      <img src={src} referrerPolicy="no-referrer" alt="HitWebCounter"/>
    </a>)}
  </div>
}
