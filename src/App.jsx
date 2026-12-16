import { useMemo, useState } from 'react'
import products from './data/products.json'
import { ArrowRight, ArrowUpRight, Box, Search, Menu, X, Wrench, Package, Printer } from 'lucide-react'

const categories = ['Wszystkie', ...[...new Set(products.map(p => p.category))].sort((a, b) => a.localeCompare(b, 'pl', { sensitivity: 'base' }))]

const translations = {
  pl: {
    aboutTitle1:'Nie drukujemy', 
    top1:'PRAKTYCZNE ROZWIĄZANIA DRUKOWANE W 3D', top2:'ZAPROJEKTOWANE I WYDRUKOWANE W POLSCE',
    shop:'Sklep', aboutNav:'O marce', instructions:'Instrukcje', contact:'Kontakt', discover:'Zobacz ofertę',
    back:'← Wróć na stronę główną', zone:'BAZA WIEDZY', pageTitle:'Instrukcje', pageTitle2:'i bezpieczeństwo',
    pageIntro:'Znajdziesz tutaj instrukcje użytkowania oraz informacje dotyczące bezpiecznego korzystania z produktów 3D STEGER.',
safetyTitle:'Informacje dotyczące bezpieczeństwa', safetyIntro:'Uchwyt przeznaczony jest do przechowywania akumulatorów Parkside X12V. Używaj produktu zgodnie z przeznaczeniem i przed montażem sprawdź, czy podłoże jest odpowiednie.', safetyItems:['Maksymalna zalecana temperatura otoczenia: 40°C.','Produkt przeznaczony wyłącznie do użytku wewnątrz pomieszczeń. Nie używaj go na zewnątrz ani nie narażaj na deszcz, śnieg lub długotrwałą wilgoć.','Chroń produkt przed długotrwałym działaniem promieni słonecznych i źródeł ciepła.','Śruby dokręcaj ręcznie śrubokrętem. Nie używaj wkrętarki ani wiertarki.'], manufacturerTitle:'Producent', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Polska',
    chooseLang:'Wybierz język instrukcji:', missing:'Nie ma instrukcji do Twojego produktu?', write:'Napisz do nas',
    rights:'WSZELKIE PRAWA ZASTRZEŻONE', home:'STRONA GŁÓWNA',
    trust1:'Praktyczne projekty', trust2:'Druk 3D', trust3:'Sprawdzone rozwiązania', trust4:'Produkcja w Polsce',
    productsTitle1:'PRODUKTY KTÓRE', productsTitle2:'UŁATWIAJĄ CODZIENNĄ PRACĘ', intro:'Funkcjonalne akcesoria, uchwyty i organizery. Wybierz produkt i przejdź do oferty na Allegro.',
    search:'Szukaj produktu...', empty:'Nie znaleziono produktów.', buy:'Kup na Allegro',
    aboutEyebrow:'KIM JESTEŚMY', aboutTitle2:'przypadkowych', aboutTitle3:'rzeczy.', aboutP1:'Tworzymy praktyczne akcesoria, które rozwiązują konkretne problemy i pomagają lepiej zorganizować przestrzeń.', aboutP2:'Łączymy własne projekty, druk 3D i dbałość o funkcjonalność. Każdy produkt ma mieć realne zastosowanie.', idea:'Masz pomysł? Porozmawiajmy',
    manualTitle:'Instrukcje i', manualTitle2:'bezpieczeństwo', manualText:'Instrukcje użytkowania i ważne informacje dotyczące produktów 3D STEGER.',
    contactEyebrow:'MASZ PYTANIE?', question:'Porozmawiajmy', talk:'o Twoim pomyśle.', contactText:'Potrzebujesz pomocy, szukasz konkretnego rozwiązania lub masz pomysł na nowy produkt? Napisz do nas.'
  },
  en: {
    aboutTitle1:'We don’t print', 
    top1:'PRACTICAL 3D-PRINTED SOLUTIONS', top2:'DESIGNED AND MADE IN POLAND',
    shop:'Shop', aboutNav:'About', instructions:'Instructions', contact:'Contact', discover:'Browse products',
    back:'← Back to homepage', zone:'KNOWLEDGE BASE', pageTitle:'Instructions', pageTitle2:'& safety',
    pageIntro:'Here you can find user manuals and information on how to use 3D STEGER products safely.',
safetyTitle:'Safety information', safetyIntro:'This holder is designed for storing Parkside X12V batteries. Use the product only for its intended purpose and check that the mounting surface is suitable before installation.', safetyItems:['Maximum recommended ambient temperature: 40°C.','For indoor use only. Do not use outdoors or expose to rain, snow or prolonged moisture.','Protect the product from prolonged direct sunlight and sources of heat.','Tighten screws by hand using a screwdriver. Do not use a power screwdriver or drill.'], manufacturerTitle:'Manufacturer', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Poland',
    chooseLang:'Choose manual language:', missing:'Can’t find the manual for your product?', write:'Contact us',
    rights:'ALL RIGHTS RESERVED', home:'HOME',
    trust1:'Practical designs', trust2:'3D printing', trust3:'Proven solutions', trust4:'Made in Poland',
    productsTitle1:'PRODUCTS THAT', productsTitle2:'MAKE EVERYDAY WORK EASIER', intro:'Functional accessories, mounts and organisers. Choose a product to view its offer on Allegro.',
    search:'Search products...', empty:'No products found.', buy:'Buy on Allegro',
    aboutEyebrow:'WHO WE ARE', aboutTitle2:'random', aboutTitle3:'things.', aboutP1:'We create practical accessories that solve real problems and help keep your space organised.', aboutP2:'We combine original designs, 3D printing and a focus on functionality. Every product should have a real purpose.', idea:'Have an idea? Let’s talk',
    manualTitle:'Instructions &', manualTitle2:'safety', manualText:'User manuals and important information about 3D STEGER products.',
    contactEyebrow:'HAVE A QUESTION?', question:'Let’s talk', talk:'about your idea.', contactText:'Need help, looking for a specific solution or have an idea for a new product? Get in touch.'
  },
  cs: {
    aboutTitle1:'Netiskneme', 
    top1:'PRAKTICKÁ ŘEŠENÍ Z 3D TISKU', top2:'NAVRŽENO A VYROBENO V POLSKU',
    shop:'Obchod', aboutNav:'O značce', instructions:'Návody', contact:'Kontakt', discover:'Prohlédnout nabídku',
    back:'← Zpět na hlavní stránku', zone:'ZÁKLADNA ZNALOSTÍ', pageTitle:'Návody', pageTitle2:'a bezpečnost',
    pageIntro:'Zde najdete návody k použití a informace o bezpečném používání produktů 3D STEGER.',
safetyTitle:'Bezpečnostní informace', safetyIntro:'Tento držák je určen k uložení akumulátorů Parkside X12V. Používejte jej pouze k určenému účelu a před montáží ověřte, zda je montážní povrch vhodný.', safetyItems:['Maximální doporučená okolní teplota: 40 °C.','Pouze pro vnitřní použití. Nepoužívejte venku a nevystavujte dešti, sněhu ani dlouhodobé vlhkosti.','Chraňte výrobek před dlouhodobým přímým slunečním zářením a zdroji tepla.','Šrouby utahujte ručně šroubovákem. Nepoužívejte elektrický šroubovák ani vrtačku.'], manufacturerTitle:'Výrobce', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Polsko',
safetyTitle:'Bezpečnostné informácie', safetyIntro:'Tento držiak je určený na uloženie akumulátorov Parkside X12V. Používajte ho iba na určený účel a pred montážou skontrolujte, či je montážny povrch vhodný.', safetyItems:['Maximálna odporúčaná teplota okolia: 40 °C.','Iba na použitie v interiéri. Nepoužívajte vonku a nevystavujte dažďu, snehu ani dlhodobej vlhkosti.','Chráňte výrobok pred dlhodobým priamym slnečným žiarením a zdrojmi tepla.','Skrutky doťahujte ručne skrutkovačom. Nepoužívajte elektrický skrutkovač ani vŕtačku.'], manufacturerTitle:'Výrobca', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Poľsko',
    chooseLang:'Vyberte jazyk návodu:', missing:'Nenašli jste návod ke svému produktu?', write:'Napište nám',
    rights:'VŠECHNA PRÁVA VYHRAZENA', home:'DOMŮ',
    trust1:'Praktické návrhy', trust2:'3D tisk', trust3:'Ověřená řešení', trust4:'Vyrobeno v Polsku',
    productsTitle1:'PRODUKTY, KTERÉ', productsTitle2:'USNADŇUJÍ KAŽDODENNÍ PRÁCI', intro:'Praktické příslušenství, držáky a organizéry. Vyberte produkt a přejděte na nabídku na Allegro.',
    search:'Hledat produkt...', empty:'Nebyly nalezeny žádné produkty.', buy:'Koupit na Allegro',
    aboutEyebrow:'KDO JSME', aboutTitle2:'náhodné', aboutTitle3:'věci.', aboutP1:'Vytváříme praktické příslušenství, které řeší konkrétní problémy a pomáhá lépe uspořádat prostor.', aboutP2:'Spojujeme vlastní návrhy, 3D tisk a důraz na funkčnost. Každý produkt musí mít skutečné využití.', idea:'Máte nápad? Promluvme si',
    manualTitle:'Návody a', manualTitle2:'bezpečnost', manualText:'Návody k použití a důležité informace o produktech 3D STEGER.',
    contactEyebrow:'MÁTE DOTAZ?', question:'Promluvme si', talk:'o vašem nápadu.', contactText:'Potřebujete pomoc, hledáte konkrétní řešení nebo máte nápad na nový produkt? Napište nám.'
  },
  sk: {
    aboutTitle1:'Netlačíme', 
    top1:'PRAKTICKÉ RIEŠENIA Z 3D TLAČE', top2:'NAVRHNUTÉ A VYROBENÉ V POĽSKU',
    shop:'Obchod', aboutNav:'O značke', instructions:'Návody', contact:'Kontakt', discover:'Pozrieť ponuku',
    back:'← Späť na hlavnú stránku', zone:'ZÁKLADŇA VEDOMOSTÍ', pageTitle:'Návody', pageTitle2:'a bezpečnosť',
    pageIntro:'Nájdete tu návody na používanie a informácie o bezpečnom používaní produktov 3D STEGER.',
    chooseLang:'Vyberte jazyk návodu:', missing:'Nenašli ste návod k svojmu produktu?', write:'Napíšte nám',
    rights:'VŠETKY PRÁVA VYHRADENÉ', home:'DOMOV',
    trust1:'Praktické návrhy', trust2:'3D tlač', trust3:'Overené riešenia', trust4:'Vyrobené v Poľsku',
    productsTitle1:'PRODUKTY, KTORÉ', productsTitle2:'UĽAHČUJÚ KAŽDODENNÚ PRÁCU', intro:'Praktické príslušenstvo, držiaky a organizéry. Vyberte produkt a prejdite na ponuku na Allegro.',
    search:'Hľadať produkt...', empty:'Nenašli sa žiadne produkty.', buy:'Kúpiť na Allegro',
    aboutEyebrow:'KTO SME', aboutTitle2:'náhodné', aboutTitle3:'veci.', aboutP1:'Vytvárame praktické príslušenstvo, ktoré rieši konkrétne problémy a pomáha lepšie usporiadať priestor.', aboutP2:'Spájame vlastné návrhy, 3D tlač a dôraz na funkčnosť. Každý produkt má mať skutočné využitie.', idea:'Máte nápad? Porozprávajme sa',
    manualTitle:'Návody a', manualTitle2:'bezpečnosť', manualText:'Návody na používanie a dôležité informácie o produktoch 3D STEGER.',
    contactEyebrow:'MÁTE OTÁZKU?', question:'Porozprávajme sa', talk:'o vašom nápade.', contactText:'Potrebujete pomoc, hľadáte konkrétne riešenie alebo máte nápad na nový produkt? Napíšte nám.'
  },
  hu: {
    aboutTitle1:'Nem nyomtatunk', 
    top1:'PRAKTIKUS, 3D NYOMTATOTT MEGOLDÁSOK', top2:'LENGYELORSZÁGBAN TERVEZVE ÉS GYÁRTVA',
    shop:'Webáruház', aboutNav:'Rólunk', instructions:'Útmutatók', contact:'Kapcsolat', discover:'Termékek megtekintése',
    back:'← Vissza a főoldalra', zone:'TUDÁSTÁR', pageTitle:'Útmutatók', pageTitle2:'és biztonság',
    pageIntro:'Itt találja a használati útmutatókat és a 3D STEGER termékek biztonságos használatával kapcsolatos információkat.',
safetyTitle:'Biztonsági tájékoztató', safetyIntro:'Ez a tartó Parkside X12V akkumulátorok tárolására szolgál. A terméket kizárólag rendeltetésének megfelelően használja, és felszerelés előtt ellenőrizze, hogy a rögzítési felület megfelelő-e.', safetyItems:['Ajánlott maximális környezeti hőmérséklet: 40 °C.','Kizárólag beltéri használatra. Ne használja kültéren, és ne tegye ki esőnek, hónak vagy tartós nedvességnek.','Óvja a terméket a tartós közvetlen napfénytől és hőforrásoktól.','A csavarokat kézi csavarhúzóval húzza meg. Ne használjon elektromos csavarozót vagy fúrót.'], manufacturerTitle:'Gyártó', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Lengyelország',
    chooseLang:'Válasszon nyelvet:', missing:'Nem találja a termékéhez tartozó útmutatót?', write:'Írjon nekünk',
    rights:'MINDEN JOG FENNTARTVA', home:'FŐOLDAL',
    trust1:'Praktikus tervek', trust2:'3D nyomtatás', trust3:'Bevált megoldások', trust4:'Lengyel gyártás',
    productsTitle1:'TERMÉKEK, AMELYEK', productsTitle2:'MEGKÖNNYÍTIK A MINDENNAPOKAT', intro:'Praktikus kiegészítők, tartók és rendszerezők. Válasszon terméket, és tekintse meg az Allegro ajánlatát.',
    search:'Termék keresése...', empty:'Nincs találat.', buy:'Vásárlás az Allegro-n',
    aboutEyebrow:'KIK VAGYUNK', aboutTitle2:'véletlenszerű', aboutTitle3:'dolgokat.', aboutP1:'Praktikus kiegészítőket készítünk, amelyek konkrét problémákat oldanak meg és segítenek a tér rendezésében.', aboutP2:'Saját terveket, 3D nyomtatást és funkcionalitást ötvözünk. Minden terméknek valódi célt kell szolgálnia.', idea:'Van egy ötlete? Beszéljünk',
    manualTitle:'Útmutatók és', manualTitle2:'biztonság', manualText:'Használati útmutatók és fontos információk a 3D STEGER termékekről.',
    contactEyebrow:'KÉRDÉSE VAN?', question:'Beszéljünk', talk:'az ötletéről.', contactText:'Segítségre van szüksége, konkrét megoldást keres, vagy új termékötlete van? Írjon nekünk.'
  }
}

const categoryNames = {
  pl:{'Wszystkie':'Wszystkie','Dom i ogród':'Dom i ogród','Milwaukee':'Milwaukee','Parkside':'Parkside','Meble':'Meble','DeWalt':'DeWalt','Montaż i budowa':'Montaż i budowa'},
  en:{'Wszystkie':'All','Dom i ogród':'Home & Garden','Milwaukee':'Milwaukee','Parkside':'Parkside','Meble':'Furniture','DeWalt':'DeWalt','Montaż i budowa':'Building & DIY'},
  cs:{'Wszystkie':'Vše','Dom i ogród':'Dům a zahrada','Milwaukee':'Milwaukee','Parkside':'Parkside','Meble':'Nábytek','DeWalt':'DeWalt','Montaż i budowa':'Montáž a stavba'},
  sk:{'Wszystkie':'Všetko','Dom i ogród':'Dom a záhrada','Milwaukee':'Milwaukee','Parkside':'Parkside','Meble':'Nábytok','DeWalt':'DeWalt','Montaż i budowa':'Montáž a stavba'},
  hu:{'Wszystkie':'Összes','Dom i ogród':'Otthon és kert','Milwaukee':'Milwaukee','Parkside':'Parkside','Meble':'Bútor','DeWalt':'DeWalt','Montaż i budowa':'Szerelés és építés'}
}

function LanguagePicker({ lang, onChange }) {
  return <div className="language-picker" aria-label="Choose language">
    {['pl','en','cs','sk','hu'].map(code => <button key={code} type="button" className={lang===code?'active':''} aria-pressed={lang===code} onClick={()=>onChange(code)}>{code.toUpperCase()}</button>)}
  </div>
}

function InstructionsPage({lang,onChange}) {
  const t=translations[lang]
  const [mobileOpen,setMobileOpen]=useState(false)
  return <div className="site-shell">
    <div className="topline"><span>{t.top1}</span><span>{t.top2}</span></div>
    <header className="header">
      <a className="brand brand-symbol" href="/" aria-label="3D STEGER – homepage"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="3D STEGER"/></span></a>
      <nav className={mobileOpen?'nav open':'nav'}><a href="/#sklep" onClick={()=>setMobileOpen(false)}>{t.shop}</a><a href="/#onas" onClick={()=>setMobileOpen(false)}>{t.aboutNav}</a><a href="/instrukcje/" onClick={()=>setMobileOpen(false)}>{t.instructions}</a><a href="/#kontakt" onClick={()=>setMobileOpen(false)}>{t.contact}</a></nav>
      <LanguagePicker lang={lang} onChange={onChange}/><a className="header-cta" href="/#sklep">{t.discover} <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>
    <main><section className="instructions-page">
      <a className="instructions-back" href="/">{t.back}</a>
      <div className="eyebrow">{t.zone} / 3D STEGER</div>
      <h1>{t.pageTitle} <em>{t.pageTitle2}</em></h1>
      <p className="instructions-intro">{t.pageIntro}</p>
      <div className="manual-grid"><article className="manual-card manual-card-languages">
        <div className="manual-card-product-image"><img src="https://a.allegroimg.com/original/1134b5/cea46b7941f191e174ca4266b3ae" alt="Parkside X12V battery holder – 4 slots"/></div>
        <div className="manual-card-copy"><span>MANUAL / PARKSIDE</span><h2>Uchwyt do akumulatorów baterii Parkside X12V – 4 miejsca</h2><small>{t.chooseLang}</small>
          <div className="manual-language-links" aria-label={t.chooseLang}>
            <a href="/instrukcje/parkside_x12v_uchwyt_4szt_PL.pdf" download lang="pl" aria-label="Pobierz instrukcję po polsku">PL</a>
            <a href="/instrukcje/parkside_x12v_uchwyt_4szt_EN.pdf" download lang="en" aria-label="Download English instructions">EN</a>
            <a href="/instrukcje/parkside_x12v_uchwyt_4szt_CZ.pdf" download lang="cs" aria-label="Stáhnout návod v češtině">CZ</a>
            <a href="/instrukcje/parkside_x12v_uchwyt_4szt_SK.pdf" download lang="sk" aria-label="Stiahnuť návod v slovenčine">SK</a>
            <a href="/instrukcje/parkside_x12v_uchwyt_4szt_HU.pdf" download lang="hu" aria-label="Magyar nyelvű útmutató letöltése">HU</a>
          </div>
        </div>
      </article></div>
      <section className="instructions-safety" aria-labelledby="instructions-safety-title">
        <div className="eyebrow" id="instructions-safety-title">{t.safetyTitle}</div>
        <p>{t.safetyIntro}</p>
        <ul>{t.safetyItems.map((item,i)=><li key={i}>{item}</li>)}</ul>
        <div className="instructions-manufacturer"><strong>{t.manufacturerTitle}:</strong> {t.manufacturer}<br/><a href="mailto:3dsteger@gmail.com">3dsteger@gmail.com</a></div>
      </section>
      <p className="instructions-note">{t.missing} <a href="mailto:3dsteger@gmail.com?subject=Product%20manual">{t.write}.</a></p>
    </section></main>
    <footer><a className="brand brand-symbol" href="/" aria-label="3D STEGER – homepage"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="3D STEGER"/></span></a><span>© {new Date().getFullYear()} 3D STEGER. {t.rights}</span><a href="mailto:3dsteger@gmail.com">{t.contact.toUpperCase()}</a><a href="/">{t.home} ↑</a></footer>
  </div>
}

function HomePage({lang,onChange}) {
  const t=translations[lang]
  const [category,setCategory]=useState('Wszystkie')
  const [query,setQuery]=useState('')
  const [mobileOpen,setMobileOpen]=useState(false)
  const filtered=useMemo(()=>products
    .filter(p=>(category==='Wszystkie'||p.category===category)&&(p.name+p.description+p.category).toLowerCase().includes(query.toLowerCase()))
    .sort((a,b)=>a.name.localeCompare(b.name,'pl',{sensitivity:'base',numeric:true})),[category,query])
  return <div className="site-shell">
    <div className="topline"><span>{t.top1}</span><span>{t.top2}</span></div>
    <header className="header">
      <a className="brand brand-symbol" href="/" aria-label="3D STEGER – homepage"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="3D STEGER"/></span></a>
      <nav className={mobileOpen?'nav open':'nav'}><a href="#sklep" onClick={()=>setMobileOpen(false)}>{t.shop}</a><a href="#onas" onClick={()=>setMobileOpen(false)}>{t.aboutNav}</a><a href="/instrukcje/" onClick={()=>setMobileOpen(false)}>{t.instructions}</a><a href="#kontakt" onClick={()=>setMobileOpen(false)}>{t.contact}</a></nav>
      <LanguagePicker lang={lang} onChange={onChange}/><a className="header-cta" href="#sklep">{t.discover} <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>
    <main>
      <section className="trust-strip"><div><Wrench/><span>{t.trust1}</span></div><div><Printer/><span>{t.trust2}</span></div><div><Package/><span>{t.trust3}</span></div><div><Box/><span>{t.trust4}</span></div></section>
      <section className="products-section" id="sklep"><div className="section-head"><div><h2>{t.productsTitle1}<br/><em>{t.productsTitle2}</em></h2></div><p>{t.intro}</p></div>
        <div className="shop-tools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{categoryNames[lang][c]||c}</button>)}</div><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label></div>
        <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}><div className="product-image">{p.image?<img src={p.image} alt={p.name}/>:<div className="product-placeholder"><Package size={42}/><span>3D STEGER</span></div>}<span className="product-number">{String(i+1).padStart(2,'0')}</span></div><div className="product-info"><div className="product-category">{categoryNames[lang][p.category]||p.category}</div><h3>{p.name}</h3>{p.description&&<p>{p.description}</p>}<div className="product-bottom"><span className="price">{p.price.toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2})} zł</span><a className="allegro-link" href={p.allegroUrl} target="_blank" rel="noreferrer">{t.buy} <ArrowUpRight size={16}/></a></div></div></article>)}</div>
        {filtered.length===0&&<div className="empty">{t.empty}</div>}
      </section>
      <section className="about" id="onas"><div className="about-image"><img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=85" alt="Product design and workshop"/></div><div className="about-copy"><div className="eyebrow">{t.aboutEyebrow}</div><h2>{t.aboutTitle1}<br/>{t.aboutTitle2} <em>{t.aboutTitle3}</em></h2><p>{t.aboutP1}</p><p>{t.aboutP2}</p><a className="text-link" href="#kontakt">{t.idea} <ArrowRight size={17}/></a></div></section>
      <a className="manuals manuals-link" id="instrukcje" href="/instrukcje/" aria-label={t.instructions}><div><div className="eyebrow">{t.zone}</div><h2>{t.manualTitle} <em>{t.manualTitle2}</em></h2><p>{t.manualText}</p></div></a>
      <section className="contact" id="kontakt"><div><div className="eyebrow">{t.contactEyebrow}</div><h2>{t.question}<br/><em>{t.talk}</em></h2></div><div className="contact-right"><p>{t.contactText}</p><div className="contact-actions"><a className="btn-primary" href="mailto:3dsteger@gmail.com">{t.write} <ArrowUpRight size={17}/></a><a className="contact-email" href="mailto:3dsteger@gmail.com">3dsteger@gmail.com</a></div></div></section>
    </main>
    <footer><a className="brand brand-symbol" href="/" aria-label="3D STEGER – homepage"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="3D STEGER"/></span></a><span>© {new Date().getFullYear()} 3D STEGER. {t.rights}</span><a href="mailto:3dsteger@gmail.com">{t.contact.toUpperCase()}</a><a href="#top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>{t.home} ↑</a></footer>
  </div>
}

function App() {
  const [lang,setLang]=useState(()=> {
    try { const saved=localStorage.getItem('3dsteger-language'); return translations[saved]?saved:'pl' } catch { return 'pl' }
  })
  const changeLanguage=(next)=>{
    if(!translations[next]) return
    setLang(next)
    try { localStorage.setItem('3dsteger-language',next) } catch {}
    document.documentElement.lang=next
  }
  document.documentElement.lang=lang
  return window.location.pathname.replace(/\/+$/,'')==='/instrukcje'
    ? <InstructionsPage lang={lang} onChange={changeLanguage}/>
    : <HomePage lang={lang} onChange={changeLanguage}/>
}

export default App
