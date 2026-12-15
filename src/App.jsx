import { useMemo, useState } from 'react'
import products from './data/products.json'
import { ArrowRight, ArrowUpRight, Box, Search, Menu, X, Wrench, Package, Printer, ChevronRight } from 'lucide-react'

const categories = ['Wszystkie', ...[...new Set(products.map(p => p.category))].sort((a, b) => a.localeCompare(b, 'pl', { sensitivity: 'base' }))]

function InstructionsPage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  return <div className="site-shell">
    <div className="topline"><span>PROJEKTUJEMY PRAKTYCZNE ROZWIĄZANIA</span><span>DRUK 3D • FUNKCJONALNOŚĆ • PORZĄDEK</span></div>
    <header className="header">
      <a className="brand brand-symbol" href="/" aria-label="3D STEGER – strona główna"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="Logo 3D STEGER"/></span></a>
      <nav className={mobileOpen ? 'nav open' : 'nav'}><a href="/#sklep" onClick={()=>setMobileOpen(false)}>Sklep</a><a href="/#onas" onClick={()=>setMobileOpen(false)}>O marce</a><a href="/instrukcje/" onClick={()=>setMobileOpen(false)}>Instrukcje</a><a href="/#kontakt" onClick={()=>setMobileOpen(false)}>Kontakt</a></nav>
      <a className="header-cta" href="/#sklep">Odkryj produkty <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>
    <main>
      <section className="instructions-page">
        <a className="instructions-back" href="/">← Wróć na stronę główną</a>
        <div className="eyebrow">STREFA UŻYTKOWNIKA / DOKUMENTACJA</div>
        <h1>Instrukcje i <em>bezpieczeństwo.</em></h1>
        <p className="instructions-intro">Wybierz produkt, aby pobrać instrukcję użytkowania i informacje dotyczące bezpieczeństwa.</p>
        <div className="manual-grid">
          <article className="manual-card manual-card-languages">
            <div className="manual-card-product-image"><img src="https://a.allegroimg.com/original/1134b5/cea46b7941f191e174ca4266b3ae" alt="Uchwyt do akumulatorów baterii Parkside X12V – 4 miejsca"/></div>
            <div className="manual-card-copy"><span>INSTRUKCJA / PARKSIDE</span><h2>Uchwyt do akumulatorów baterii Parkside X12V – 4 miejsca</h2><small>Wybierz język instrukcji</small>
              <div className="manual-language-links" aria-label="Wybierz język instrukcji">
                <a href="/instrukcje/instrukcja_parkside_x12v_PL.pdf" download lang="pl" aria-label="Pobierz instrukcję po polsku">PL</a>
                <a href="/instrukcje/instrukcja_parkside_x12v_EN.pdf" download lang="en" aria-label="Download English instructions">EN</a>
                <a href="/instrukcje/instrukcja_parkside_x12v_CZ.pdf" download lang="cs" aria-label="Stáhnout návod v češtině">CZ</a>
                <a href="/instrukcje/instrukcja_parkside_x12v_SK.pdf" download lang="sk" aria-label="Stiahnuť návod v slovenčine">SK</a>
                <a href="/instrukcje/instrukcja_parkside_x12v_HU.pdf" download lang="hu" aria-label="Magyar nyelvű útmutató letöltése">HU</a>
              </div>
            </div>
          </article>
        </div>
        <p className="instructions-note">Nie ma instrukcji do Twojego produktu? <a href="mailto:3dsteger@gmail.com?subject=Prośba%20o%20instrukcję">Napisz do nas.</a></p>
      </section>
    </main>
    <footer><a className="brand brand-symbol" href="/" aria-label="3D STEGER – strona główna"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="Logo 3D STEGER"/></span></a><span>© {new Date().getFullYear()} 3D STEGER. Wszystkie prawa zastrzeżone.</span><a href="mailto:3dsteger@gmail.com?subject=Kontakt%20-%203D%20STEGER">KONTAKT</a><a href="/">STRONA GŁÓWNA ↑</a></footer>
  </div>
}

function HomePage() {
  const [category, setCategory] = useState('Wszystkie')
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const filtered = useMemo(() => products
    .filter(p => (category === 'Wszystkie' || p.category === category) && (p.name + p.description + p.category).toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, 'pl', { sensitivity: 'base', numeric: true })), [category, query])
  return <div className="site-shell">
    <div className="topline"><span>PROJEKTUJEMY PRAKTYCZNE ROZWIĄZANIA</span><span>DRUK 3D • FUNKCJONALNOŚĆ • PORZĄDEK</span></div>
    <header className="header">
      <a className="brand brand-symbol" href="#" aria-label="3D STEGER – strona główna"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="Logo 3D STEGER"/></span></a>
      <nav className={mobileOpen ? 'nav open' : 'nav'}><a href="#sklep" onClick={()=>setMobileOpen(false)}>Sklep</a><a href="#onas" onClick={()=>setMobileOpen(false)}>O marce</a><a href="/instrukcje/" onClick={()=>setMobileOpen(false)}>Instrukcje</a><a href="#kontakt" onClick={()=>setMobileOpen(false)}>Kontakt</a></nav>
      <a className="header-cta" href="#sklep">Odkryj produkty <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>
    <main>
      <section className="trust-strip"><div><Wrench/><span>Funkcjonalne projekty</span></div><div><Printer/><span>Druk 3D FDM</span></div><div><Package/><span>Praktyczne akcesoria</span></div><div><Box/><span>Porządek w warsztacie</span></div></section>
      <section className="products-section" id="sklep"><div className="section-head"><div><div className="eyebrow">POZNAJ NASZĄ OFERTĘ</div><h2>Rozwiązania, które<br/><em>ułatwiają pracę.</em></h2></div><p>Wybierz kategorię i znajdź akcesoria dopasowane do Twoich narzędzi i przestrzeni.</p></div>
        <div className="shop-tools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Szukaj produktu..."/></label></div>
        <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}><div className="product-image">{p.image ? <img src={p.image} alt={p.name}/> : <div className="product-placeholder"><Package size={42}/><span>3D STEGER</span></div>}<span className="product-number">{String(i+1).padStart(2,'0')}</span></div><div className="product-info"><div className="product-category">{p.category}</div><h3>{p.name}</h3>{p.description && <p>{p.description}</p>}<div className="product-bottom"><span className="price">{p.price.toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2})} zł</span><a className="allegro-link" href={p.allegroUrl} target="_blank" rel="noreferrer">Kup na Allegro <ArrowUpRight size={16}/></a></div></div></article>)}</div>
        {filtered.length===0 && <div className="empty">Nie znaleziono produktów. Spróbuj zmienić wyszukiwanie.</div>}
      </section>
      <section className="about" id="onas"><div className="about-image"><img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=85" alt="Praca nad projektem"/></div><div className="about-copy"><div className="eyebrow">POZNAJ 3D STEGER</div><h2>Nie drukujemy<br/>dla samego <em>drukowania.</em></h2><p>Tworzymy przedmioty, które rozwiązują konkretne problemy. Od pomysłu i projektu, przez dobór materiału, aż po gotowy element, który trafia do Twojego warsztatu.</p><p>Stawiamy na użyteczność, dopracowane detale i sensowne wykorzystanie technologii druku 3D.</p><a className="text-link" href="#kontakt">Masz pomysł na produkt? Napisz do nas <ArrowRight size={17}/></a></div></section>
      <a className="manuals manuals-link" id="instrukcje" href="/instrukcje/" aria-label="Przejdź do instrukcji i bezpieczeństwa produktów"><div><div className="eyebrow">STREFA UŻYTKOWNIKA</div><h2>Instrukcje i <em>pliki.</em></h2><p>Instrukcje użytkowania i bezpieczeństwa do naszych produktów znajdziesz w jednym miejscu.</p></div></a>
      <section className="contact" id="kontakt"><div><div className="eyebrow">JESTEŚMY DO DYSPOZYCJI</div><h2>Masz pytanie?<br/><em>Porozmawiajmy.</em></h2></div><div className="contact-right"><p>Potrzebujesz pomocy z doborem produktu, kompatybilnością lub instrukcją? Skontaktuj się z nami.</p><div className="contact-actions"><a className="btn-primary" href="mailto:3dsteger@gmail.com">Napisz do nas <ArrowUpRight size={17}/></a><a className="contact-email" href="mailto:3dsteger@gmail.com">3dsteger@gmail.com</a></div></div></section>
    </main>
    <footer><a className="brand brand-symbol" href="#" aria-label="3D STEGER – strona główna"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="Logo 3D STEGER"/></span></a><span>© {new Date().getFullYear()} 3D STEGER. Wszystkie prawa zastrzeżone.</span><a href="mailto:3dsteger@gmail.com?subject=Kontakt%20-%203D%20STEGER">KONTAKT</a><a href="#top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>DO GÓRY ↑</a></footer>
  </div>
}
function App() {
  return window.location.pathname.replace(/\/+$/, '') === '/instrukcje' ? <InstructionsPage /> : <HomePage />
}

export default App
