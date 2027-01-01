import Gallery, { galleryLabels } from './Gallery'
import ManualGrid from './ManualGrid'
import { useEffect, useMemo, useState } from 'react'
import products from './data/products.json'
import { TriangleAlert, ArrowRight, ArrowUpRight, Box, Search, Menu, X, Wrench, Package, Printer } from 'lucide-react'

const categories = ['Wszystkie', ...[...new Set(products.map(p => p.category))].sort((a, b) => a.localeCompare(b, 'pl', { sensitivity: 'base' }))]

const translations = {
  pl: {
    aboutTitle1:'Nie drukujemy', 
    top1:'PRAKTYCZNE ROZWIĄZANIA DRUKOWANE W 3D', top2:'ZAPROJEKTOWANE I WYDRUKOWANE W POLSCE',
    otherLove:'Nasza druga miłość',
    shop:'Sklep', aboutNav:'O marce', instructions:'Instrukcje', contact:'Kontakt', discover:'Zobacz ofertę',
    back:'← Wróć na stronę główną', zone:'BAZA WIEDZY', pageTitle:'Instrukcje', pageTitle2:'i bezpieczeństwo',
    pageIntro:'Znajdziesz tutaj instrukcje użytkowania oraz informacje dotyczące bezpiecznego korzystania z produktów 3D STEGER.',
    safetyTitle:'Informacje dotyczące bezpieczeństwa',
    manualSafety:"Przed użyciem przeczytaj instrukcję produktu i sprawdź, w jakich warunkach można go używać.",
    safetyItems:[
      "Używaj produktu zgodnie z przeznaczeniem. Przed każdym użyciem sprawdź jego stan.",
      "Jeśli montaż wymaga wkrętów, dokręcaj je ręcznie śrubokrętem, bez użycia elektronarzędzi.",
      "Jeśli zauważysz pęknięcia, odkształcenia lub luźne mocowanie, przerwij użytkowanie."
    ],
    manufacturerTitle:'Producent', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Polska',
    chooseLang:'Wybierz język instrukcji:', missing:'Nie ma instrukcji do Twojego produktu?', write:'Napisz do nas',
    rights:'WSZELKIE PRAWA ZASTRZEŻONE', home:'STRONA GŁÓWNA',
    trust1:'Praktyczne projekty', trust2:'Druk 3D', trust3:'Sprawdzone rozwiązania', trust4:'Produkcja w Polsce',
    productsTitle1:'PRODUKTY, KTÓRE', productsTitle2:'UŁATWIAJĄ CODZIENNĄ PRACĘ', intro:'Funkcjonalne akcesoria, uchwyty i organizery. Wybierz produkt i przejdź do oferty na Allegro.',
    search:'Szukaj produktu...', empty:'Nie znaleziono produktów.', buy:'Kup na Allegro',
    aboutEyebrow:"Druk 3D w Jarocinie", aboutTitle2:'przypadkowych', aboutTitle3:'rzeczy.', aboutP1:"Projektujemy i drukujemy w technologii FDM uchwyty, organizery i akcesoria do domu i warsztatu. Nasze własne produkty znajdziesz w katalogu powyżej.", aboutP2:"Drukujemy też na zamówienie z gotowego pliku 3D. Jeśli masz tylko pomysł, zaprojektujemy model na podstawie szkicu i wymiarów.", idea:"Zapytaj o wycenę",
    manualTitle:'Instrukcje i', manualTitle2:'bezpieczeństwo', manualText:'Instrukcje użytkowania i ważne informacje dotyczące produktów 3D STEGER.',
    contactEyebrow:'MASZ PYTANIE?', question:'Porozmawiajmy', talk:'o Twoim pomyśle.', contactText:"Wyślij plik 3D lub szkic z wymiarami. Napisz, ile sztuk potrzebujesz i do czego posłuży wydruk."
  },
  en: {
    aboutTitle1:'We don’t print', 
    top1:'PRACTICAL 3D-PRINTED SOLUTIONS', top2:'DESIGNED AND MADE IN POLAND',
    otherLove:'Our other love',
    shop:'Shop', aboutNav:'About', instructions:'Instructions', contact:'Contact', discover:'Browse products',
    back:'← Back to homepage', zone:'KNOWLEDGE BASE', pageTitle:'Instructions', pageTitle2:'& safety',
    pageIntro:'Here you can find user manuals and information on how to use 3D STEGER products safely.',
    safetyTitle:'Safety information',
    manualSafety:"Read the product manual before use and check the recommended operating conditions.",
    safetyItems:[
      "Use the product only for its intended purpose. Check its condition before each use.",
      "If mounting screws are required, tighten them by hand with a screwdriver. Do not use power tools for tightening.",
      "Stop using the product if you notice cracks, deformation or loose fixings."
    ],
    manufacturerTitle:'Manufacturer', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Poland',
    chooseLang:'Choose manual language:', missing:'Can’t find the manual for your product?', write:'Contact us',
    rights:'ALL RIGHTS RESERVED', home:'HOME',
    trust1:'Practical designs', trust2:'3D printing', trust3:'Proven solutions', trust4:'Made in Poland',
    productsTitle1:'PRODUCTS THAT', productsTitle2:'MAKE EVERYDAY WORK EASIER', intro:'Functional accessories, mounts and organisers. Choose a product to view its offer on Allegro.',
    search:'Search products...', empty:'No products found.', buy:'Buy on Allegro',
    aboutEyebrow:"3D printing in Jarocin", aboutTitle2:'random', aboutTitle3:'things.', aboutP1:"We design and print holders, organisers and accessories for homes and workshops in Jarocin, Poland, using FDM technology. Browse our own products above.", aboutP2:"For customers in and around Jarocin, we print from your 3D file or design a model from a sketch and measurements.", idea:"Request a quote",
    manualTitle:'Instructions &', manualTitle2:'safety', manualText:'User manuals and important information about 3D STEGER products.',
    contactEyebrow:'HAVE A QUESTION?', question:'Let’s talk', talk:'about your idea.', contactText:"Email your 3D file or a dimensioned sketch. Tell us how many parts you need and how you plan to use them."
  },
  cs: {
    aboutTitle1:'Netiskneme', 
    top1:'PRAKTICKÁ ŘEŠENÍ Z 3D TISKU', top2:'NAVRŽENO A VYROBENO V POLSKU',
    otherLove:'Naše druhá láska',
    shop:'Obchod', aboutNav:'O značce', instructions:'Návody', contact:'Kontakt', discover:'Prohlédnout nabídku',
    back:'← Zpět na hlavní stránku', zone:'ZÁKLADNA ZNALOSTÍ', pageTitle:'Návody', pageTitle2:'a bezpečnost',
    pageIntro:'Zde najdete návody k použití a informace o bezpečném používání produktů 3D STEGER.',
    safetyTitle:'Bezpečnostní informace',
    manualSafety:"Před použitím si přečtěte návod k výrobku a ověřte, za jakých podmínek jej lze používat.",
    safetyItems:[
      "Výrobek používejte pouze k určenému účelu. Před každým použitím zkontrolujte jeho stav.",
      "Pokud montáž vyžaduje šrouby, dotahujte je ručně šroubovákem bez použití elektrického nářadí.",
      "Pokud zjistíte praskliny, deformace nebo uvolněné upevnění, přestaňte výrobek používat."
    ],
    manufacturerTitle:'Výrobce', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Polsko',
    chooseLang:'Vyberte jazyk návodu:', missing:'Nenašli jste návod ke svému produktu?', write:'Napište nám',
    rights:'VŠECHNA PRÁVA VYHRAZENA', home:'DOMŮ',
    trust1:'Praktické návrhy', trust2:'3D tisk', trust3:'Ověřená řešení', trust4:'Vyrobeno v Polsku',
    productsTitle1:'PRODUKTY, KTERÉ', productsTitle2:'USNADŇUJÍ KAŽDODENNÍ PRÁCI', intro:'Praktické příslušenství, držáky a organizéry. Vyberte produkt a přejděte na nabídku na Allegro.',
    search:'Hledat produkt...', empty:'Nebyly nalezeny žádné produkty.', buy:'Koupit na Allegro',
    aboutEyebrow:"3D tisk v Jarocině", aboutTitle2:'náhodné', aboutTitle3:'věci.', aboutP1:"V polském Jarocině navrhujeme a tiskneme technologií FDM držáky, organizéry a doplňky do domácnosti i dílny. Naše výrobky najdete v katalogu výše.", aboutP2:"Pro zákazníky z Jarocina a okolí tiskneme na zakázku z dodaného 3D souboru. Podle náčrtu a rozměrů vám také navrhneme model.", idea:"Požádat o cenovou nabídku",
    manualTitle:'Návody a', manualTitle2:'bezpečnost', manualText:'Návody k použití a důležité informace o produktech 3D STEGER.',
    contactEyebrow:'MÁTE DOTAZ?', question:'Promluvme si', talk:'o vašem nápadu.', contactText:"Pošlete nám 3D soubor nebo náčrt s rozměry. Uveďte počet kusů a účel použití."
  },
  sk: {
    aboutTitle1:'Netlačíme', 
    top1:'PRAKTICKÉ RIEŠENIA Z 3D TLAČE', top2:'NAVRHNUTÉ A VYROBENÉ V POĽSKU',
    otherLove:'Naša druhá láska',
    shop:'Obchod', aboutNav:'O značke', instructions:'Návody', contact:'Kontakt', discover:'Pozrieť ponuku',
    back:'← Späť na hlavnú stránku', zone:'ZÁKLADŇA VEDOMOSTÍ', pageTitle:'Návody', pageTitle2:'a bezpečnosť',
    pageIntro:'Nájdete tu návody na používanie a informácie o bezpečnom používaní produktov 3D STEGER.',
    safetyTitle:'Bezpečnostné informácie',
    manualSafety:"Pred použitím si prečítajte návod k výrobku a overte, za akých podmienok ho môžete používať.",
    safetyItems:[
      "Výrobok používajte iba na určený účel. Pred každým použitím skontrolujte jeho stav.",
      "Ak montáž vyžaduje skrutky, doťahujte ich ručne skrutkovačom bez použitia elektrického náradia.",
      "Ak zistíte praskliny, deformácie alebo uvoľnené upevnenie, prestaňte výrobok používať."
    ],
    manufacturerTitle:'Výrobca', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Poľsko',
    chooseLang:'Vyberte jazyk návodu:', missing:'Nenašli ste návod k svojmu produktu?', write:'Napíšte nám',
    rights:'VŠETKY PRÁVA VYHRADENÉ', home:'DOMOV',
    trust1:'Praktické návrhy', trust2:'3D tlač', trust3:'Overené riešenia', trust4:'Vyrobené v Poľsku',
    productsTitle1:'PRODUKTY, KTORÉ', productsTitle2:'UĽAHČUJÚ KAŽDODENNÚ PRÁCU', intro:'Praktické príslušenstvo, držiaky a organizéry. Vyberte produkt a prejdite na ponuku na Allegro.',
    search:'Hľadať produkt...', empty:'Nenašli sa žiadne produkty.', buy:'Kúpiť na Allegro',
    aboutEyebrow:"3D tlač v Jarocine", aboutTitle2:'náhodné', aboutTitle3:'veci.', aboutP1:"V poľskom Jarocine navrhujeme a tlačíme technológiou FDM držiaky, organizéry a doplnky do domácnosti aj dielne. Naše výrobky nájdete v katalógu vyššie.", aboutP2:"Pre zákazníkov z Jarocina a okolia tlačíme na objednávku z dodaného 3D súboru. Podľa náčrtu a rozmerov vám navrhneme aj model.", idea:"Požiadať o cenovú ponuku",
    manualTitle:'Návody a', manualTitle2:'bezpečnosť', manualText:'Návody na používanie a dôležité informácie o produktoch 3D STEGER.',
    contactEyebrow:'MÁTE OTÁZKU?', question:'Porozprávajme sa', talk:'o vašom nápade.', contactText:"Pošlite nám 3D súbor alebo náčrt s rozmermi. Uveďte počet kusov a účel použitia."
  },
  hu: {
    aboutTitle1:'Nem nyomtatunk', 
    top1:'PRAKTIKUS, 3D NYOMTATOTT MEGOLDÁSOK', top2:'LENGYELORSZÁGBAN TERVEZVE ÉS GYÁRTVA',
    otherLove:'A másik szerelmünk',
    shop:'Webáruház', aboutNav:'Rólunk', instructions:'Útmutatók', contact:'Kapcsolat', discover:'Termékek megtekintése',
    back:'← Vissza a főoldalra', zone:'TUDÁSTÁR', pageTitle:'Útmutatók', pageTitle2:'és biztonság',
    pageIntro:'Itt találja a használati útmutatókat és a 3D STEGER termékek biztonságos használatával kapcsolatos információkat.',
    safetyTitle:'Biztonsági tájékoztató',
    manualSafety:"Használat előtt olvassa el a termék útmutatóját, és ellenőrizze a használati feltételeket.",
    safetyItems:[
      "A terméket csak rendeltetésszerűen használja. Minden használat előtt ellenőrizze az állapotát.",
      "Ha a rögzítéshez csavarok szükségesek, kézzel, csavarhúzóval húzza meg őket. A meghúzáshoz ne használjon elektromos szerszámot.",
      "Ha repedést, alakváltozást vagy laza rögzítést észlel, hagyja abba a termék használatát."
    ],
    manufacturerTitle:'Gyártó', manufacturer:'Steger Gerard Stefaniak, ul. Wrocławska 79b, 63-200 Jarocin, Lengyelország',
    chooseLang:'Válasszon nyelvet:', missing:'Nem találja a termékéhez tartozó útmutatót?', write:'Írjon nekünk',
    rights:'MINDEN JOG FENNTARTVA', home:'FŐOLDAL',
    trust1:'Praktikus tervek', trust2:'3D nyomtatás', trust3:'Bevált megoldások', trust4:'Lengyel gyártás',
    productsTitle1:'TERMÉKEK, AMELYEK', productsTitle2:'MEGKÖNNYÍTIK A MINDENNAPOKAT', intro:'Praktikus kiegészítők, tartók és rendszerezők. Válasszon terméket, és tekintse meg az Allegro ajánlatát.',
    search:'Termék keresése...', empty:'Nincs találat.', buy:'Vásárlás az Allegro-n',
    aboutEyebrow:"3D nyomtatás Jarocinban", aboutTitle2:'véletlenszerű', aboutTitle3:'dolgokat.', aboutP1:"A lengyelországi Jarocinban tartókat, rendszerezőket és kiegészítőket tervezünk és nyomtatunk FDM technológiával otthonok és műhelyek számára. Saját termékeink a fenti katalógusban találhatók.", aboutP2:"Jarocin és környéke ügyfeleinek kész 3D fájlból is nyomtatunk, vagy méretezett vázlat alapján modellt tervezünk.", idea:"Árajánlatkérés",
    manualTitle:'Útmutatók és', manualTitle2:'biztonság', manualText:'Használati útmutatók és fontos információk a 3D STEGER termékekről.',
    contactEyebrow:'KÉRDÉSE VAN?', question:'Beszéljünk', talk:'az ötletéről.', contactText:"Küldje el a 3D fájlt vagy a méretezett vázlatot. Írja meg a kívánt darabszámot és a felhasználás célját."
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
    {['pl','en','cs','sk','hu'].map(code => <button key={code} type="button" className={lang===code?'active':''} aria-pressed={lang===code} onClick={()=>onChange(code)}>{code==='cs'?'CZ':code.toUpperCase()}</button>)}
  </div>
}

const footerText = {
  pl: ['Kopiowanie i rozpowszechnianie zdjęć oraz treści bez zgody autora jest zabronione.', 'Unikalni odwiedzający (IP)', 'Wszystkie odsłony'],
  en: ['Copying and distributing photos and content without the author’s permission is prohibited.', 'Unique visitors (IP)', 'Total page views'],
  cs: ['Kopírování a šíření fotografií a obsahu bez souhlasu autora je zakázáno.', 'Unikátní návštěvníci (IP)', 'Celkový počet zobrazení'],
  sk: ['Kopírovanie a šírenie fotografií a obsahu bez súhlasu autora je zakázané.', 'Unikátni návštevníci (IP)', 'Celkový počet zobrazení'],
  hu: ['A fényképek és a tartalmak másolása és terjesztése a szerző engedélye nélkül tilos.', 'Egyedi látogatók (IP)', 'Összes oldalmegtekintés']
}

const adsId = 'AW-758188849'
const adsLabels = {
  whatsapp: 'f3g6CJ_5-tAdELGWxOkC',
  email: 'm9UECN-ZhNEdELGWxOkC',
  allegro: '0rqiCOKZhNEdELGWxOkC'
}
const consentKey = '3dsteger-ads-v1'
const denied = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied'}
let adsLoaded = false

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(consentKey))
    if (saved?.expires > Date.now() && typeof saved.allow === 'boolean') return saved
  } catch {}
  return null
}

function enableAds() {
  if (adsLoaded) return
  adsLoaded = true
  window.dataLayer ||= []
  window.gtag = function() { window.dataLayer.push(arguments) }
  window.gtag('consent','default',denied)
  window.gtag('consent','update',{...denied, ad_storage:'granted', ad_user_data:'granted'})
  window.gtag('js',new Date())
  window.gtag('config',adsId,{
    allow_ad_personalization_signals:false, allow_google_signals:false, allow_enhanced_conversions:false
  })
  const tag = document.createElement('script')
  tag.async = true
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + adsId
  document.head.appendChild(tag)
}

function disableAds() {
  if (!adsLoaded) return
  adsLoaded = false
  window.gtag('consent','update',denied)
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0]
    if (name.startsWith('_gcl_') || name === '_gclau') {
      document.cookie = name + '=; Max-Age=0; Path=/'
      document.cookie = name + '=; Max-Age=0; Path=/; Domain=3dsteger.pl'
    }
  }
  window.location.reload()
}

function trackAdClick(action) {
  if (!adsLoaded || !Object.hasOwn(adsLabels,action)) return
  window.gtag('event','conversion',{send_to:adsId + '/' + adsLabels[action], value:0, currency:'PLN'})
}

const consentText = {
  pl:['Ustawienia prywatności','Czy możemy mierzyć skuteczność reklam? Za Twoją zgodą Google Ads użyje cookies i otrzyma adres IP, informacje o wizycie i kliknięciach w WhatsApp, e-mail i oferty Allegro. Zgodę możesz wycofać w stopce.','Jak Google używa danych','Odrzucam','Zgadzam się'],
  en:['Privacy settings','May we measure ad performance? With your consent Google Ads will use cookies and receive your IP address, visit details and clicks on WhatsApp, email and Allegro links. You can withdraw consent in the footer.','How Google uses data','Decline','Accept'],
  cs:['Nastavení soukromí','Můžeme měřit účinnost reklam? S vaším souhlasem bude Google Ads používat cookies a získá vaši IP adresu, údaje o návštěvě a kliknutích na WhatsApp, e-mail a nabídky Allegro. Souhlas můžete odvolat v zápatí.','Jak Google používá data','Odmítám','Souhlasím'],
  sk:['Nastavenia súkromia','Môžeme merať účinnosť reklám? S vaším súhlasom bude Google Ads používať cookies a získa vašu IP adresu, údaje o návšteve a kliknutiach na WhatsApp, e-mail a ponuky Allegro. Súhlas môžete odvolať v päte stránky.','Ako Google používa údaje','Odmietam','Súhlasím'],
  hu:['Adatvédelmi beállítások','Mérhetjük a hirdetések hatékonyságát? Ha hozzájárulsz, a Google Ads sütiket használ, megkapja az IP-címedet, a látogatásod adatait és a WhatsApp-, e-mail- és Allegro-linkekre történő kattintásaidat. A hozzájárulásodat a láblécben visszavonhatod.','A Google adatkezelése','Elutasítom','Elfogadom']
}

function AdsConsent({lang}) {
  const [choice,setChoice] = useState(readChoice)
  const [editing,setEditing] = useState(false)
  const [title,info,more,no,yes] = consentText[lang]
  useEffect(()=>{
    function sync(event) {
      if (event.key === consentKey || event.key === null) setChoice(readChoice())
    }
    window.addEventListener('storage',sync)
    return () => window.removeEventListener('storage',sync)
  },[])
  useEffect(()=>{
    if (choice?.allow) enableAds()
    else disableAds()
    if (!choice) return
    const timer = setInterval(()=>{
      if (Date.now() >= choice.expires) {
        try { localStorage.removeItem(consentKey) } catch {}
        setChoice(null)
      }
    },60000)
    return () => clearInterval(timer)
  },[choice])
  function choose(allow) {
    const next = {allow, expires:Date.now()+180*86400000}
    try { localStorage.setItem(consentKey,JSON.stringify(next)) }
    catch { try { localStorage.removeItem(consentKey) } catch {} }
    setChoice(next)
    setEditing(false)
  }
  return <>
    <style>{`
      .privacy-settings{background:none;border:0;color:#ddd;text-decoration:underline;cursor:pointer;font:inherit;padding:10px}
      .ads-choice{position:fixed;z-index:10000;bottom:14px;left:14px;width:min(420px,100vw - 28px);box-sizing:border-box;max-height:80vh;overflow:auto;text-align:left;background:#18191b;border:1px solid #494b4e;box-shadow:0 6px 32px #0008;color:#eee;font:14px/1.5 system-ui,sans-serif;padding:18px;border-radius:12px}
      .ads-choice a{color:white;text-decoration:underline}
      .ads-choice div{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}
      .ads-choice button{flex:1 1 105px;color:white;background:#303235;border:1px solid #777;border-radius:6px;cursor:pointer;min-height:44px;font:inherit;font-weight:600}
      .ads-choice button:hover{border-color:var(--red)}
    `}</style>
    <button className="privacy-settings" onClick={()=>setEditing(true)}>{title}</button>
    {(!choice || editing) && <div role="region" aria-label={title} className="ads-choice">
      {info} <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">{more}</a>
      <div><button onClick={()=>choose(false)}>{no}</button><button onClick={()=>choose(true)}>{yes}</button></div>
    </div>}
  </>
}

function SiteFooter({lang, home = false}) {
  const t = translations[lang]
  const [notice, visitors, views] = footerText[lang]
  return <footer className="site-footer">
    <style>{`
      .site-footer{display:grid;grid-template-columns:1fr 2.5fr 1fr;gap:24px;background:#0b0c0d;color:#aaaeb2;font-size:13px;line-height:1.55;padding:38px 6%}
      .site-footer .copyright{text-align:center}
      .site-footer small{display:block;color:#91969b;font-size:12px;margin:6px 0 14px}
      .site-footer nav,.site-footer .counts{display:flex;justify-content:center;gap:18px}
      .site-footer nav{font-size:11px;letter-spacing:.6px}
      .site-footer nav a:hover{color:var(--red)}
      .site-footer address{font-style:normal;text-align:right}
      .site-footer .counts{margin-top:10px;justify-content:flex-end;gap:12px}
      .site-footer .counts img{display:block}
      @media(max-width:850px){
        .site-footer{grid-template-columns:1fr;justify-items:center;gap:18px;padding:26px 5%}
        .site-footer address{text-align:center}
        .site-footer .counts{justify-content:center}
      }
    `}</style>
    <a className="brand brand-symbol" href="/" aria-label={t.home}><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="3D STEGER"/></span></a>
    <div className="copyright">
      © {new Date().getFullYear()} 3D STEGER. {t.rights[0] + t.rights.slice(1).toLowerCase()}.
      <small>{notice}</small>
      <a className="privacy-settings" href="/polityka-prywatnosci.html" hrefLang="pl" style={{display:'block',marginBottom:6}}>
        {({pl:'Polityka prywatności',en:'Privacy policy (PL)',cs:'Zásady ochrany osobních údajů (PL)',sk:'Ochrana osobných údajov (PL)',hu:'Adatvédelmi tájékoztató (PL)'})[lang]}
      </a>
      <AdsConsent lang={lang}/>
      <nav>
        <a onClick={()=>trackAdClick('email')} href="mailto:3dsteger@gmail.com">{t.contact.toUpperCase()}</a>
        <a href={home ? '#top' : '/'} onClick={home ? () => window.scrollTo({top:0,behavior:'smooth'}) : undefined}>{t.home} ↑</a>
      </nav>
    </div>
    <address>ul. Wrocławska 79b, Jarocin
      <div className="counts">
        {[[21532769,'ip',visitors],[21532768,'page',views]].map(([id,type,label]) =>
          <img key={id} src={`https://www.hitwebcounter.com/counter/counter.php?page=${id}&style=0038&nbdigits=5&type=${type}`}
              alt={label} decoding="async" referrerPolicy="origin"
              onError={event => {event.currentTarget.style.display='none'}} />)}
      </div>
    </address>
  </footer>
}

function StegerJarocinLink({label, onClick}) {
  return <a className="steger-jarocin" href="https://stegerjarocin.pl/" target="_blank" rel="noopener noreferrer" onClick={onClick}>
    <strong>STEGER Jarocin <span aria-hidden="true">↗</span></strong>
    <small>{label} <span aria-hidden="true">♥</span></small>
  </a>
}

function InstructionsPage({lang,onChange}) {
  const t=translations[lang]
  const [mobileOpen,setMobileOpen]=useState(false)
  return <div className="site-shell">
    <div className="topline"><span>{t.top1}</span><span>{t.top2}</span></div>
    <header className="header">
      <a className="brand brand-symbol" href="/" aria-label="3D STEGER – homepage"><span className="brand-mark"><img src="/logo-3dsteger.svg" alt="3D STEGER"/></span></a>
      <nav className={mobileOpen?'nav open':'nav'}><a href="/#sklep" onClick={()=>setMobileOpen(false)}>{t.shop}</a><a href="/#onas" onClick={()=>setMobileOpen(false)}>{t.aboutNav}</a><a href="/#galeria" onClick={()=>setMobileOpen(false)}>{galleryLabels[lang][0]}</a><a href="/instrukcje/" onClick={()=>setMobileOpen(false)}>{t.instructions}</a><a href="/#kontakt" onClick={()=>setMobileOpen(false)}>{t.contact}</a>
        <StegerJarocinLink label={t.otherLove} onClick={()=>setMobileOpen(false)}/>
      </nav>
      <LanguagePicker lang={lang} onChange={onChange}/><a className="header-cta" href="/#sklep">{t.discover} <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>
    <main><section className="instructions-page">
      <a className="instructions-back" href="/">{t.back}</a>
      <div className="eyebrow">{t.zone} / 3D STEGER</div>
      <h1>{t.pageTitle} <em>{t.pageTitle2}</em></h1>
      <p className="instructions-intro">{t.pageIntro}</p>
      <ManualGrid lang={lang} t={t} products={products}/>
      <section className="instructions-safety" aria-labelledby="instructions-safety-title">
        <h2 id="instructions-safety-title"><TriangleAlert size={22} aria-hidden="true"/>{t.safetyTitle}</h2>
        <p>{t.manualSafety}</p>
        <ul>{t.safetyItems.map((item,i)=><li key={i}>{item}</li>)}</ul>
        <div className="instructions-manufacturer"><strong>{t.manufacturerTitle}:</strong> {t.manufacturer}<br/><a onClick={()=>trackAdClick('email')} href="mailto:3dsteger@gmail.com">3dsteger@gmail.com</a></div>
      </section>
      <p className="instructions-note">{t.missing} <a onClick={()=>trackAdClick('email')} href="mailto:3dsteger@gmail.com?subject=Product%20manual">{t.write}.</a></p>
    </section></main>
    <SiteFooter lang={lang}/>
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
      <nav className={mobileOpen?'nav open':'nav'}><a href="#sklep" onClick={()=>setMobileOpen(false)}>{t.shop}</a><a href="#onas" onClick={()=>setMobileOpen(false)}>{t.aboutNav}</a><a href="/#galeria" onClick={()=>setMobileOpen(false)}>{galleryLabels[lang][0]}</a><a href="/instrukcje/" onClick={()=>setMobileOpen(false)}>{t.instructions}</a><a href="#kontakt" onClick={()=>setMobileOpen(false)}>{t.contact}</a>
        <StegerJarocinLink label={t.otherLove} onClick={()=>setMobileOpen(false)}/>
      </nav>
      <LanguagePicker lang={lang} onChange={onChange}/><a className="header-cta" href="#sklep">{t.discover} <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>
    <main>
      <section className="trust-strip"><div><Wrench/><span>{t.trust1}</span></div><div><Printer/><span>{t.trust2}</span></div><div><Package/><span>{t.trust3}</span></div><div><Box/><span>{t.trust4}</span></div></section>
      <section className="products-section" id="sklep"><div className="section-head"><div><h1>{t.productsTitle1}<br/><em>{t.productsTitle2}</em></h1></div><p>{t.intro}</p></div>
        <div className="shop-tools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{categoryNames[lang][c]||c}</button>)}</div><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label></div>
        <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}><div className="product-image">{p.image?<img src={p.image} alt={p.name}/>:<div className="product-placeholder"><Package size={42}/><span>3D STEGER</span></div>}<span className="product-number">{String(i+1).padStart(2,'0')}</span></div><div className="product-info"><div className="product-category">{categoryNames[lang][p.category]||p.category}</div><h3>{p.name}</h3>{p.description&&<p>{p.description}</p>}<div className="product-bottom"><a className="allegro-link" onClick={()=>trackAdClick('allegro')} href={p.allegroUrl} target="_blank" rel="noreferrer">{t.buy} <ArrowUpRight size={16}/></a></div></div></article>)}</div>
        {filtered.length===0&&<div className="empty">{t.empty}</div>}
      </section>
      <section className="about" id="onas"><div className="about-image"><img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=85" alt="Product design and workshop"/></div><div className="about-copy"><div className="eyebrow">{t.aboutEyebrow}</div><h2>{t.aboutTitle1}<br/>{t.aboutTitle2} <em>{t.aboutTitle3}</em></h2><p>{t.aboutP1}</p><p>{t.aboutP2}</p><a className="text-link" href="#kontakt">{t.idea} <ArrowRight size={17}/></a></div></section>
      <Gallery lang={lang} products={products}/>
      <a className="manuals manuals-link" id="instrukcje" href="/instrukcje/" aria-label={t.instructions}><div><div className="eyebrow">{t.zone}</div><h2>{t.manualTitle} <em>{t.manualTitle2}</em></h2><p>{t.manualText}</p></div></a>
      <section className="contact" id="kontakt"><div><div className="eyebrow">{t.contactEyebrow}</div><h2>{t.question}<br/><em>{t.talk}</em></h2></div><div className="contact-right"><p>{t.contactText}</p><div className="contact-actions"><a className="btn-primary" onClick={()=>trackAdClick('email')} href="mailto:3dsteger@gmail.com">{t.write} <ArrowUpRight size={17}/></a><a className="btn-primary contact-whatsapp" onClick={()=>trackAdClick('whatsapp')} href="https://wa.me/48665183331" rel="noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path stroke="currentColor" strokeWidth="1.8" d="M3.3 17A10 10 0 1 1 7 20.7L2 22Z"/>
          <path fill="currentColor" d="M8 6.3c-.7 0-1.8 1.4-1.8 2.8 0 3.2 5.3 8.6 9 8.6 1.5 0 2.9-1 2.9-2.7 0-.3-.2-.5-.5-.6l-2.6-1.2c-.3-.1-.5 0-.7.3l-1 1.2c-1.6-.6-3.1-2-3.8-3.5l.9-1.2c.2-.3.2-.5.1-.8L9.4 6.7c-.2-.5-.6-.4-1.4-.4Z"/>
        </svg>WhatsApp
      </a><a className="contact-email" onClick={()=>trackAdClick('email')} href="mailto:3dsteger@gmail.com">3dsteger@gmail.com</a></div></div></section>
    </main>
    <SiteFooter lang={lang} home/>
  </div>
}

function App() {
  const [lang,setLang]=useState(()=> {
    const supported = Object.keys(translations)
    try {
      const saved = localStorage.getItem('3dsteger-language')
      if (supported.includes(saved)) return saved
    } catch {}
    for (const locale of navigator.languages?.length ? navigator.languages : [navigator.language]) {
      const code = locale?.toLowerCase().split('-')[0]
      if (supported.includes(code)) return code
    }
    return 'pl'
  })
  const changeLanguage=(next)=>{
    if(!translations[next]) return
    setLang(next)
    try { localStorage.setItem('3dsteger-language',next) } catch {}
    document.documentElement.lang=next
  }
  document.documentElement.lang=lang
  return window.location.pathname.replace(/\/+$/,'').replace(/\/index\.html$/, '')==='/instrukcje'
    ? <InstructionsPage lang={lang} onChange={changeLanguage}/>
    : <HomePage lang={lang} onChange={changeLanguage}/>
}

export default App