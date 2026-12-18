import packoutPair from './assets/packout-pair.webp'
import { useState } from 'react'
import { Download, Search } from 'lucide-react'
import manuals from './data/manuals.json'

const languages = { pl: 'PL', en: 'EN', cs: 'CZ', sk: 'SK', hu: 'HU' }
const downloads = {
  pl: 'Pobierz instrukcję', en: 'Download manual', cs: 'Stáhnout návod',
  sk: 'Stiahnuť návod', hu: 'Útmutató letöltése'
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ł', 'l')
    .replace(/[^a-z0-9]/g, '')
}

export default function ManualGrid({ lang, t, products }) {
  const [query, setQuery] = useState('')
  const words = query.trim().split(/\s+/).map(normalize)
  const cards = manuals.map(manual => {
    const product = products.find(p => p.id === manual.id)
    const title = manual[lang] || product?.name || manual.en
    const index = normalize([product?.name, ...Object.values(manual)].join(' '))
    return { ...manual, title, index, image: product?.image }
  }).filter(card => words.every(word => card.index.includes(word)))
    .sort((a,b) => a.title.localeCompare(b.title, lang, { sensitivity: 'base', numeric: true }))

  return <>
    <label className="manual-search">
      <Search size={19} aria-hidden="true"/>
      <input type="search" value={query} onChange={e => setQuery(e.target.value)}
        placeholder={t.search} aria-label={t.search}/>
      <output>{cards.length} / {manuals.length}</output>
    </label>
    <div className="manual-grid">
      {cards.map(({ id, file, title, image }) => (
        <article className="manual-card manual-card-languages" key={id}>
          <div className="manual-card-product-image">
            <img src={id === 'packout-2x' ? packoutPair : ['19115253990','18587732222','18208096616'].includes(id) && image ? image : `/manual-images/${id}.webp`}
              loading="lazy" alt="" onError={({ currentTarget }) => {
                if (image && currentTarget.getAttribute('src') !== image) currentTarget.src = image
                else currentTarget.hidden = true
              }}/>
          </div>
          <div className="manual-card-copy">
            <span><Download size={14} aria-hidden="true"/> PDF / {languages[lang]}</span>
            <h2><a href={`/instrukcje/${file}_${languages[lang]}.pdf`} download
              aria-label={`${downloads[lang]} – ${title} (${languages[lang]})`}>{title}</a></h2>
          </div>
          <div className="manual-language-links" role="group" aria-label={t.chooseLang}>
            <small>{t.chooseLang}</small>
            {Object.entries(languages).map(([code, suffix]) => (
              <a key={code} href={`/instrukcje/${file}_${suffix}.pdf`} download
                hrefLang={code} lang={code} className={lang === code ? 'selected' : ''}
                aria-label={`${downloads[code]} – ${title} (${suffix})`}>{suffix}</a>
            ))}
          </div>
        </article>
      ))}
    </div>
    {!cards.length && <p role="status">{t.empty}</p>}
  </>
}
