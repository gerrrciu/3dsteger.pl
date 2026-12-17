import React, { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react'
import './gallery.css'

export const galleryLabels = {
  pl:['Galeria','Realizacje','Poprzednie','Następne','Zamknij','Pokaż wszystkie','Zwiń'],
  en:['Gallery','Our work','Previous','Next','Close','Show all','Show less'],
  cs:['Galerie','Realizace','Předchozí','Další','Zavřít','Zobrazit vše','Sbalit'],
  sk:['Galéria','Realizácie','Predchádzajúce','Ďalšie','Zavrieť','Zobraziť všetko','Zbaliť'],
  hu:['Galéria','Munkáink','Előző','Következő','Bezárás','Összes kép','Kevesebb']
}

const files = import.meta.glob('./assets/galeria/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', { eager:true, query:'?url', import:'default' })
const photos = Object.entries(files)
  .filter(([path])=>/\.(jpe?g|png|webp|avif)$/i.test(path))
  .sort(([a],[b])=>a.localeCompare(b,'pl',{numeric:true}))
  .map(([path,src])=>{
    const name = path.split('/').pop().replace(/\.[^.]+$/, '')
    return {src,title:name.match(/\[([^\]]+)\]/)?.[1]?.trim() || name.replace(/_/g,' ')}
  })

export default function Gallery({lang,products}) {
  const [label,heading,prev,next,close,more,less] = galleryLabels[lang]
  const [expanded,setExpanded] = useState(false)
  const [index,setIndex] = useState(null)
  const dialog = useRef(null)
  const touch = useRef(null)
  const images = photos.length ? photos : products
    .filter(p=>['19154400795','18270000391','17301887704'].includes(p.id))
    .map(p=>({src:p.image,title:p.name}))
  const current = images[index]
  const step = delta=>setIndex(i=>(i+delta+images.length)%images.length)
  if (!images.length) return null
  return <section className="work-gallery" id="galeria" aria-label={label}>
    <div className="eyebrow">{label}</div>
    <h2>{heading}<em>.</em></h2>
    <div className="work-grid">
      {images.slice(0,expanded ? images.length : 6).map(({src,title},i)=>
        <button key={i} onClick={()=>{setIndex(i);dialog.current.showModal()}}>
          <img loading="lazy" src={src} alt=""/>
          <span>{title}<Expand size={16} aria-hidden="true"/></span>
        </button>)}
    </div>
    {images.length>6 && <button className="btn-outline" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?less:more}</button>}
    <dialog ref={dialog} aria-label={label} onClose={()=>setIndex(null)}
      onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight') step(1); if(e.key==='ArrowLeft') step(-1)}}>
      <button aria-label={close} onClick={()=>dialog.current.close()}><X/></button>
      {current && <figure onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0]:null}}
        onTouchEnd={e=>{
          const start=touch.current
          touch.current=null
          if(!start) return
          const dx=e.changedTouches[0].clientX-start.clientX
          if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)) step(dx<0?1:-1)
        }}>
        <img src={current.src} alt={current.title}/>
        <figcaption aria-live="polite">{index+1} / {images.length} · {current.title}</figcaption>
      </figure>}
      {images.length>1 && <>
        <button className="work-prev" aria-label={prev} onClick={()=>step(-1)}><ChevronLeft/></button>
        <button className="work-next" aria-label={next} onClick={()=>step(1)}><ChevronRight/></button>
      </>}
    </dialog>
  </section>
}
