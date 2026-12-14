import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Box, Search, Menu, X, Wrench, Package, Printer, ChevronRight } from 'lucide-react'

const categories = ['Wszystkie', 'Milwaukee', 'Parkside', 'DeWalt', 'Organizacja warsztatu', 'Dom i meble']
const products = [
  { id: 1, name: 'Uchwyt na ładowarkę Milwaukee', category: 'Milwaukee', desc: 'Praktyczny uchwyt ścienny na ładowarkę. Porządek na stanowisku i szybki dostęp do sprzętu.', price: '—', image: 'https://images.unsplash.com/photo-1581092918056-0c4c3 成?auto=format&fit=crop&w=900&q=85', badge: 'Bestseller', allegro: '' },
  { id: 2, name: 'Organizer akumulatorów Parkside', category: 'Parkside', desc: 'Miejsce na akumulatory i osprzęt. Modułowa organizacja przestrzeni warsztatowej.', price: '—', image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=85', badge: 'Praktyczne', allegro: '' },
  { id: 3, name: 'Uchwyt narzędziowy DeWalt', category: 'DeWalt', desc: 'Solidny uchwyt do uporządkowania narzędzi i wykorzystania wolnej przestrzeni na ścianie.', price: '—', image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8a4d?auto=format&fit=crop&w=900&q=85', badge: 'Warsztat', allegro: '' },
  { id: 4, name: 'Zestaw haczyków i wieszaków', category: 'Organizacja warsztatu', desc: 'Drobne elementy, które pomagają utrzymać porządek w garażu, warsztacie i domu.', price: '—', image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937affe?auto=format&fit=crop&w=900&q=85', badge: 'Organizacja', allegro: '' },
]
function App() {
  const [category, setCategory] = useState('Wszystkie')
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const filtered = useMemo(() => products.filter(p => (category === 'Wszystkie' || p.category === category) && (p.name + p.desc + p.category).toLowerCase().includes(query.toLowerCase())), [category, query])
  return <div className="site-shell">
    <div className="topline"><span>PROJEKTUJEMY PRAKTYCZNE ROZWIĄZANIA</span><span>DRUK 3D • FUNKCJONALNOŚĆ • PORZĄDEK</span></div>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark"><Box size={23}/></span><span>3D<span className="red">STEGER</span><small>MADE TO FIT YOUR WORKSHOP</small></span></a>
      <nav className={mobileOpen ? 'nav open' : 'nav'}><a href="#sklep" onClick={()=>setMobileOpen(false)}>Sklep</a><a href="#onas" onClick={()=>setMobileOpen(false)}>O marce</a><a href="#instrukcje" onClick={()=>setMobileOpen(false)}>Instrukcje</a><a href="#kontakt" onClick={()=>setMobileOpen(false)}>Kontakt</a></nav>
      <a className="header-cta" href="#sklep">Odkryj produkty <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>
    <main>
      <section className="hero">
        <div className="hero-grid"></div><div className="hero-copy"><div className="eyebrow"><span className="dot"/> AKCESORIA DRUKOWANE W 3D</div><h1>Twój warsztat.<br/><em>Twój porządek.</em><br/>Nasze rozwiązania.</h1><p>Przemyślane akcesoria, uchwyty i organizery tworzone z myślą o codziennej pracy. Mniej bałaganu. Więcej miejsca na działanie.</p><div className="hero-actions"><a className="btn-primary" href="#sklep">Zobacz produkty <ArrowRight size={17}/></a><a className="btn-quiet" href="#onas">Poznaj 3D STEGER</a></div><div className="hero-stats"><div><b>FDM</b><span>technologia druku</span></div><div><b>Na co dzień</b><span>praktyczne zastosowanie</span></div><div><b>3D STEGER</b><span>projekt i wykonanie</span></div></div></div><div className="hero-visual"><div className="visual-frame"><img src="https://images.unsplash.com/photo-1581092918056-0c4c3?auto=format&fit=crop&w=1200&q=85" alt="Warsztat i narzędzia"/><div className="visual-label"><span>01 / WORKSHOP SYSTEMS</span><b>Organizacja, która<br/>robi różnicę.</b></div></div><div className="floating-tag"><Printer size={17}/><span>PROJEKTOWANE<br/><b>Z MYŚLĄ O UŻYTKU</b></span></div></div>
      </section>
      <section className="trust-strip"><div><Wrench/><span>Funkcjonalne projekty</span></div><div><Printer/><span>Druk 3D FDM</span></div><div><Package/><span>Praktyczne akcesoria</span></div><div><Box/><span>Porządek w warsztacie</span></div></section>
      <section className="products-section" id="sklep"><div className="section-head"><div><div className="eyebrow">POZNAJ NASZĄ OFERTĘ</div><h2>Rozwiązania, które<br/><em>ułatwiają pracę.</em></h2></div><p>Wybierz kategorię i znajdź akcesoria dopasowane do Twoich narzędzi i przestrzeni.</p></div>
        <div className="shop-tools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Szukaj produktu..."/></label></div>
        <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} onError={e=>{e.currentTarget.src='https://images.unsplash.com/photo-1581092918056-0c4c3?auto=format&fit=crop&w=900&q=85'}}/><span className="product-badge">{p.badge}</span><span className="product-number">0{i+1}</span></div><div className="product-info"><div className="product-category">{p.category}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="product-bottom"><span className="price">{p.price}</span><a className="allegro-link" href={p.allegro || 'https://allegro.pl/'} target="_blank" rel="noreferrer">Kup na Allegro <ArrowUpRight size={16}/></a></div></div></article>)}</div>
        {filtered.length===0 && <div className="empty">Nie znaleziono produktów. Spróbuj zmienić wyszukiwanie.</div>}
      </section>
      <section className="about" id="onas"><div className="about-image"><img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=85" alt="Praca nad projektem"/></div><div className="about-copy"><div className="eyebrow">POZNAJ 3D STEGER</div><h2>Nie drukujemy<br/>dla samego <em>drukowania.</em></h2><p>Tworzymy przedmioty, które rozwiązują konkretne problemy. Od pomysłu i projektu, przez dobór materiału, aż po gotowy element, który trafia do Twojego warsztatu.</p><p>Stawiamy na użyteczność, dopracowane detale i sensowne wykorzystanie technologii druku 3D.</p><a className="text-link" href="#kontakt">Masz pomysł na produkt? Napisz do nas <ArrowRight size={17}/></a></div></section>
      <section className="manuals" id="instrukcje"><div><div className="eyebrow">STREFA UŻYTKOWNIKA</div><h2>Instrukcje i <em>pliki.</em></h2><p>W jednym miejscu znajdziesz instrukcje montażu, dokumentację i materiały pomocnicze do naszych produktów.</p><a className="btn-outline" href="mailto:kontakt@3dsteger.pl?subject=Instrukcje%20i%20pliki">Zapytaj o instrukcję <ArrowUpRight size={16}/></a></div><div className="manual-icon"><Package size={66}/><span>DOCUMENTATION / 3D STEGER</span></div></section>
      <section className="contact" id="kontakt"><div><div className="eyebrow">JESTEŚMY DO DYSPOZYCJI</div><h2>Masz pytanie?<br/><em>Porozmawiajmy.</em></h2></div><div className="contact-right"><p>Potrzebujesz pomocy z doborem produktu, kompatybilnością lub instrukcją? Skontaktuj się z nami.</p><a className="btn-primary" href="mailto:kontakt@3dsteger.pl">Napisz do nas <ArrowUpRight size={17}/></a></div></section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark"><Box size={22}/></span><span>3D<span className="red">STEGER</span><small>MADE TO FIT YOUR WORKSHOP</small></span></a><span>© {new Date().getFullYear()} 3D STEGER. Wszystkie prawa zastrzeżone.</span><a href="#top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>DO GÓRY ↑</a></footer>
  </div>
}
export default App