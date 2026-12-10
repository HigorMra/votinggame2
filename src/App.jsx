import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, CircleHelp, Cookie, Copy, CreditCard, Gift, Heart, Home, Instagram, LockKeyhole, Mail, Menu, Minus, Plus, Search, ShieldCheck, ShoppingBag, ShoppingCart, Snowflake, Sparkles, Star, Ticket, Truck, UserRound, X, Zap } from 'lucide-react'
import { products } from './products.js'

const navItems = [['/', 'Início'], ['/black-friday', 'Black Friday'], ['/natal', 'Natal'], ['/cupons', 'Ofertas']]
const departmentItems = [['/games', 'Games', 'Jogos e acessórios'], ['/eletrodomesticos', 'Eletrodomésticos', 'Produtos para casa'], ['/acessorios-tecnologia', 'Acessórios e Tecnologia', 'Smartwatches e acessórios']]
const categories = [
  { name: 'Presentes', icon: '🎁', tag: 'presentes' },
  { name: 'Iluminação Natalina', icon: '✦', tag: 'iluminacao' },
  { name: 'Árvores de Natal', icon: '✳', tag: 'decoracao' },
  { name: 'Cestas de Natal', icon: '🎁', tag: 'cestas' },
  { name: 'Eletrodomésticos', icon: '⌁', tag: 'eletrodomesticos' },
  { name: 'Acessórios e Tecnologia', icon: '⌚', tag: 'acessorios-tecnologia' },
]
const CART_KEY = 'vitrine-natal-2026-cart'
const FAVORITES_KEY = 'vitrine-natal-2026-favorites'
const CONSENT_KEY = 'vitrine-cookie-preferences-v1'
const safeRead = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
const money = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
const cartLineUnitPrice = (entry, product) => { if (!product || product.price == null) return null; const base = product.variants?.colorPrices?.[entry.color] ?? product.price; return Number(base) + (entry.giftWrap && ['Presentes', 'Acessórios e Tecnologia'].includes(product.category) ? 15 : 0) }
const featuredOffers = products.filter(product => ['arvore-natal-210', 'arvore-natal-luxo-300', 'cesta-natal-14-vida', 'kit-bolas-natal-luvinco', 'kit-100-bolas-natal-kizumba', 'air-fryer-wap-barbecue-ab1030', 'cooktop-atlas-agile-up-4-bocas', 'aspirador-wap-gtw10', 'robo-aspirador-wap-w90', 'controle-sony-dualsense-branco-ps5', 'controle-nintendo-switch-2-pro', 'gta-vi-ps5-fisico', 'jbl-flip-7', 'echo-dot-5-amazon-preto', 'cascata-natal-laruno-20m-800-leds'].includes(product.id))

function navigate(to) { window.history.pushState({}, '', to); window.dispatchEvent(new PopStateEvent('popstate')); window.scrollTo({ top: 0, behavior: 'smooth' }) }
function Link({ to, children, className = '', onClick, ...props }) { return <a href={to} className={className} onClick={(event) => { onClick?.(event); if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); navigate(to) }} {...props}>{children}</a> }

function CampaignTicker() { return <div className="ticker" aria-label="Informações da loja"><div className="ticker-track"><span>ANÚNCIOS DE NATAL 2026</span><i>✦</i><span>CONSULTE PREÇO E DISPONIBILIDADE</span><i>✦</i><span>COMPRA PELO LINK DO ANÚNCIO</span><i>✦</i><span>ANÚNCIOS DE NATAL 2026</span><i>✦</i><span>CONSULTE PREÇO E DISPONIBILIDADE</span><i>✦</i><span>COMPRA PELO LINK DO ANÚNCIO</span><i>✦</i></div></div> }

function Header({ route, count, favoriteCount, onCookies, onSearch, onAccount, onFavorites }) {
  const [term, setTerm] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [departmentsOpen, setDepartmentsOpen] = useState(false)
  const navLinks = <>{navItems.slice(0,1).map(([path,label])=><Link key={path} to={path} onClick={()=>setMenuOpen(false)} className={route===path?'nav-link active':'nav-link'}>{label}</Link>)}<div className={departmentsOpen?'department-menu is-open':'department-menu'}><button className="nav-link department-toggle" type="button" aria-expanded={departmentsOpen} onClick={()=>setDepartmentsOpen(open=>!open)}>Departamentos <ChevronDown size={15}/></button>{departmentsOpen&&<div className="department-dropdown" role="menu">{departmentItems.map(([path,label,detail])=><Link key={path} to={path} role="menuitem" onClick={()=>{setDepartmentsOpen(false);setMenuOpen(false)}} className={route===path?'department-item active':'department-item'}><span>{label}</span><small>{detail}</small><ArrowRight size={16}/></Link>)}</div>}</div>{navItems.slice(1).map(([path,label])=><Link key={path} to={path} onClick={()=>setMenuOpen(false)} className={route===path?'nav-link active':'nav-link'}>{label}</Link>)}</>
  return <div className="header-wrap"><CampaignTicker/><header className="site-header"><div className="header-inner"><button className="mobile-menu icon-control" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button><Link to="/" className="wordmark" aria-label="Vitrine Natal, início"><span className="brand-glyph"><img className="brand-logo" src="/products/vitrine-mark.svg" alt=""/></span><span>VITRINE<span className="gold-word">NATAL</span><small>BLACK FRIDAY 2026</small></span></Link><form className="header-search" onSubmit={(event) => { event.preventDefault(); onSearch(term) }}><Search size={18}/><input value={term} onChange={(event) => setTerm(event.target.value)} placeholder="O que você procura hoje?" aria-label="Buscar produtos"/><button type="submit">BUSCAR</button></form><div className="header-actions"><button className="icon-control account-action" aria-label="Minha conta" onClick={onAccount}><UserRound/><span>Conta</span></button><button className="icon-control favorite-shortcut" aria-label={`Favoritos, ${favoriteCount} itens`} onClick={onFavorites}><span className="favorite-icon-wrap"><Heart/><b>{favoriteCount}</b></span><span>Favoritos</span></button><Link to="/carrinho" className="cart-link" aria-label={`Carrinho com ${count} itens`}><span className="cart-icon"><ShoppingBag/><b>{count}</b></span><span className="cart-label">Carrinho</span></Link><a className="partner-badge" href="https://www.mercadolivre.com.br/afiliados" target="_blank" rel="noopener noreferrer" aria-label="Parceiro MELI+, afiliados Mercado Livre"><img src="/products/afiliados-mercado-livre.jpg" alt="Afiliados Mercado Livre"/><span>PARCEIRO MELI+</span></a><button className="icon-control cookie-shortcut" onClick={onCookies} aria-label="Preferências de cookies"><Cookie size={18}/></button></div></div><nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Navegação principal">{navLinks}</nav></header></div>
}

function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer) }, [])
  const blackFriday = new Date(2026, 10, 27, 0, 0, 0).getTime()
  const christmas = new Date(2026, 11, 24, 23, 59, 59).getTime()
  const deadline = now < blackFriday ? blackFriday : christmas
  const distance = Math.max(0, deadline - now)
  const days = Math.floor(distance / 86400000)
  const hours = Math.floor((distance % 86400000) / 3600000)
  const minutes = Math.floor((distance % 3600000) / 60000)
  const seconds = Math.floor((distance % 60000) / 1000)
  return <div className="countdown-block"><span className="countdown-caption"><span className="live-dot"/> {now < blackFriday ? 'A BLACK FRIDAY COMEÇA EM' : 'O NATAL CHEGA EM'}</span><div className="countdown-units">{[[days,'DIAS'],[hours,'HORAS'],[minutes,'MIN'],[seconds,'SEG']].map(([value,label]) => <div className="countdown-unit" key={label}><b>{String(value).padStart(2,'0')}</b><small>{label}</small></div>)}</div></div>
}

const heroMessages = [
  { eyebrow: 'ANÚNCIOS DE NATAL 2026', line1: <>Escolha seu presente de Natal.</>, line2: 'Consulte preço e disponibilidade no anúncio.' },
  { eyebrow: 'PRESENTES DE NATAL 2026', line1: 'Surpreenda quem você ama.', line2: 'Veja os detalhes dos produtos.' },
  { eyebrow: 'ANÚNCIOS EM DESTAQUE', line1: 'Árvore, cesta e kit de bolas em oferta.', line2: 'Consulte valores e condições no anúncio.' },
]
function HeroOfferCarousel() {
  const [active,setActive]=useState(0)
  const move=(direction)=>setActive(index=>(index+direction+featuredOffers.length)%featuredOffers.length)
  useEffect(()=>{const timer=window.setInterval(()=>move(1),5000);return()=>clearInterval(timer)},[])
  const product=featuredOffers[active]
  const saved=product.oldPrice ? product.oldPrice-product.price : null
  return <div className="hero-offer-rotator">
    <Link className="hero-offer-card" to={'/produto/'+product.slug} aria-live="polite">
      <div className="hero-offer-image"><img src={product.image} alt={product.imageAlt}/><span>OFERTA DE NATAL</span></div>
      <div className="hero-offer-content"><small>{product.category}</small><h2>{product.name}</h2>{product.oldPrice&&<del>{money(product.oldPrice)}</del>}<strong>{money(product.price)}</strong><span className="hero-offer-savings">{saved ? 'VOCÊ ECONOMIZA '+money(saved) : 'PREÇO ESPECIAL'}</span><span className="hero-offer-cta">VER OFERTA <ArrowRight size={16}/></span></div>
    </Link>
    <button className="hero-offer-arrow hero-offer-prev" type="button" onClick={()=>move(-1)} aria-label="Oferta anterior"><ArrowLeft size={20}/></button>
    <button className="hero-offer-arrow hero-offer-next" type="button" onClick={()=>move(1)} aria-label="Próxima oferta"><ArrowRight size={20}/></button>
    <div className="hero-offer-pagination" aria-label="Ofertas em destaque">{featuredOffers.map((item,index)=><button key={item.id} type="button" onClick={()=>setActive(index)} className={index===active?'selected':''} aria-label={'Mostrar oferta: '+item.name}/>)}</div>
  </div>
}

function OpeningBannerCarousel() {
  const slides=[
    {image:'/products/banner-casa-ofertas-extendido.jpg',alt:'Tudo para sua casa: até 50% OFF e envios rápidos.',to:'/cupons'},
    {image:'/products/banner-games-final-ano.jpg',alt:'Promoções de final de ano para começar o ano imerso nos games.',to:'/games'},
    {image:'/products/banner-acessorios-tecnologia-final-ano.jpg',alt:'Presentes de tecnologia e acessórios com até 65% OFF para Natal e Ano Novo.',to:'/acessorios-tecnologia'},
  ]
  const [active,setActive]=useState(0)
  const move=(direction)=>setActive(index=>(index+direction+slides.length)%slides.length)
  useEffect(()=>{const timer=window.setInterval(()=>move(1),7000);return()=>clearInterval(timer)},[])
  const slide=slides[active]
  return <section className="opening-banner opening-banner-carousel" aria-label="Banners de ofertas">
    <div className="opening-banner-track" style={{width:`${slides.length*100}%`,transform:`translate3d(-${active*(100/slides.length)}%,0,0)`}} aria-live="polite">
      {slides.map((item,index)=><Link key={item.image} className="opening-banner-slide" style={{flexBasis:`${100/slides.length}%`,width:`${100/slides.length}%`}} to={item.to} aria-label={item.to==='/games'?'Ver bloco Games':item.to==='/acessorios-tecnologia'?'Ver Acessórios e Tecnologia':'Ver ofertas para sua casa'} tabIndex={active===index?0:-1} aria-hidden={active!==index}>
        <img src={item.image} alt={item.alt}/>
      </Link>)}
    </div>
    <button className="opening-banner-arrow opening-banner-prev" type="button" onClick={()=>move(-1)} aria-label="Banner anterior"><ArrowLeft size={20}/></button>
    <button className="opening-banner-arrow opening-banner-next" type="button" onClick={()=>move(1)} aria-label="Próximo banner"><ArrowRight size={20}/></button>
    <div className="opening-banner-dots" aria-label="Selecionar banner">{slides.map((item,index)=><button key={item.image} type="button" className={index===active?'selected':''} onClick={()=>setActive(index)} aria-label={'Mostrar banner '+(index+1)}/>)}</div>
  </section>
}

function GamesSection(props) {
  const items=products.filter(product=>product.tags.includes('games'))
  return <section className="games-section page-container" aria-labelledby="games-title">
    <SectionTitle eyebrow="GAMES" title="Jogos e acessórios" action="VER TODOS" to="/games"/>
    <ProductGrid list={items} {...props}/>
  </section>
}

function Hero() { const [active,setActive]=useState(0); useEffect(()=>{const timer=setInterval(()=>setActive(i=>(i+1)%heroMessages.length),5000);return()=>clearInterval(timer)},[]); const message=heroMessages[active]; return <section className="hero-campaign"><div className="hero-glow"/><div className="hero-content"><div className="hero-copy"><span className="hero-eyebrow" aria-live="polite"><Sparkles size={15}/> {message.eyebrow}</span><h1>BLACK FRIDAY<br/><em>DE NATAL</em></h1><p>{message.line1}<br/>{message.line2}</p><Countdown/><div className="hero-actions"><Link to="/cupons" className="button button-red">VER ANÚNCIOS <ArrowRight size={17}/></Link><Link to="/natal" className="button button-outline">VER PRODUTOS <Gift size={17}/></Link></div><div className="hero-pagination" aria-label={`Mensagem ${active+1} de ${heroMessages.length}`}>{heroMessages.map((item,index)=><button key={item.eyebrow} className={index===active?'selected':''} onClick={()=>setActive(index)} aria-label={`Mostrar mensagem ${index+1}`}/>)}</div><span className="hero-demo-note">OFERTAS ROTATIVAS · CLIQUE PARA VER O PRODUTO</span></div><HeroOfferCarousel/></div><div className="hero-photo-credit">Campanha de Natal</div><div className="hero-stamp"><span>NATAL</span><b>2026</b><i>• ANÚNCIOS •</i></div><Snowfall/></section> }

function SectionTitle({ eyebrow, title, action, to='/cupons' }) { return <div className="section-title"><div><span>{eyebrow}</span><h2>{title}</h2></div>{action && <Link to={to} className="section-action">{action}<ArrowRight size={16}/></Link>}</div> }

function CategoryRail({ onCategory }) { return <section className="category-section page-container"><SectionTitle eyebrow="ENCONTRE O PRESENTE CERTO" title="Compre por categoria"/><div className="category-rail">{categories.map((category,index) => <a href="/cupons" onClick={event=>{event.preventDefault();onCategory(category.name)}} key={category.name} className={`category-bubble category-${index}`}><span>{category.icon}</span><b>{category.name}</b></a>)}</div></section> }

function ProductCard({ product, favorite, toggleFavorite }) {
  return <article className="product-card" data-product-id={product.id}><div className="product-picture"><Link to={`/produto/${product.slug}`} aria-label={`Ver ${product.name}`}><img src={product.image} alt={product.imageAlt} loading="lazy"/></Link><span className="discount-tag">{product.oldPrice?`ECONOMIZE ${money(product.oldPrice-product.price)}`:'ANÚNCIO'}</span><button className={favorite ? 'favorite-button is-favorite' : 'favorite-button'} onClick={() => toggleFavorite(product.id)} aria-label={favorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}><Heart size={18} fill={favorite ? 'currentColor' : 'none'}/></button><span className="product-category-tag">{product.category}</span></div><div className="product-info"><span className="product-eyebrow">NATAL 2026</span><h3>{product.name}</h3><p>{product.detail}</p>{product.oldPrice&&<del className="product-old-price">{money(product.oldPrice)}</del>}<strong className="sale-price">{product.price == null ? 'Preço a definir' : money(product.price)}</strong><small className="installments">Consulte o frete e as condições de compra.</small><Link className="add-button" to={`/produto/${product.slug}`}>VER OFERTA <ArrowRight size={16}/></Link></div></article>
}

function ProductGrid({ list, cart = [], favorites = [], ...props }) { return <div className="product-grid">{list.map((product) => <ProductCard key={product.id} product={product} inCart={cart.some(item => item.id === product.id)} favorite={favorites.includes(product.id)} {...props}/>)}</div> }

function FlashDeals(props) { return <section className="flash-section page-container" id="ofertas"><div className="flash-heading"><div className="flash-icon"><Gift size={22}/></div><div><span>OFERTAS DE NATAL</span><h2>Ofertas em destaque</h2></div></div><ProductGrid list={featuredOffers} {...props}/><p className="legal-mini">Clique em uma oferta para ver o produto e suas informações.</p></section> }

function AppliancesSection({ ...props }) { const items=products.filter(product=>product.category==='Eletrodomésticos'); return <section className="appliances-section page-container" aria-labelledby="appliances-title"><div className="appliances-heading"><span aria-hidden="true">⌁</span><div><small>NOVA CATEGORIA</small><h2 id="appliances-title">Eletrodomésticos</h2><p>Uma seleção para completar sua casa e presentear neste Natal.</p></div><Link to="/eletrodomesticos" className="section-action">VER CATEGORIA <ArrowRight size={16}/></Link></div>{items.length ? <ProductGrid list={items} {...props}/> : <div className="appliances-empty"><strong>Novidades em breve</strong><p>Estamos preparando os anúncios de eletrodomésticos. Os produtos aparecerão aqui assim que forem cadastrados no catálogo.</p></div>}</section> }

function CountdownMini() { const [seconds,setSeconds]=useState(59); useEffect(()=>{const i=setInterval(()=>setSeconds(v=>v===0?59:v-1),1000);return()=>clearInterval(i)},[]); return <b>00:{String(seconds).padStart(2,'0')}</b> }

function GiftGuide() { const guides=[['PISCA-PISCAS','Luzes para decorar','Iluminação Natalina','✦'],['ÁRVORES DE NATAL','Decoração para sua casa','Árvores de Natal','✳'],['CESTAS DE NATAL','Uma opção para presentear','Cestas de Natal','🎁']]; return <section className="gift-guide page-container"><SectionTitle eyebrow="ESCOLHA SEU PRESENTE" title="Explore os anúncios" action="VER CATÁLOGO"/><div className="guide-grid">{guides.map(([title,desc,category,icon],i)=><button type="button" key={category} onClick={()=>navigate('/cupons')} className={`guide-card guide-${i}`}><span className="guide-icon">{icon}</span><div><b>{title}</b><small>{desc}</small></div><ArrowRight size={19}/></button>)}</div></section> }

function Benefits() { return <section className="benefits page-container"><div><span><Truck/></span><div><b>FRETE</b><small>Consulte no anúncio</small></div></div><div><span><CircleHelp/></span><div><b>INFORMAÇÕES</b><small>Veja detalhes do produto</small></div></div><div><span><LockKeyhole/></span><div><b>COMPRA</b><small>Link externo a configurar</small></div></div><div><span><CreditCard/></span><div><b>PAGAMENTO</b><small>Condições no anúncio</small></div></div></section> }

function CouponBanner({ notify }) { const copy=async()=>{try{await navigator.clipboard.writeText('NATALBF');notify('Cupom NATALBF copiado!')}catch{notify('Cupom: NATALBF')}}; return <section className="coupon-banner page-container"><div className="coupon-star">✳</div><div className="coupon-copy"><span>UM PRESENTE EXTRA PRA VOCÊ</span><h2>15% OFF extra</h2><p>Use o cupom <b>NATALBF</b> no carrinho.</p></div><button onClick={copy} className="coupon-copy-button"><Copy size={17}/> COPIAR CUPOM</button><span className="coupon-demo">CUPOM DEMONSTRATIVO</span></section> }

function Newsletter({ notify }) { const [email,setEmail]=useState(''); return <section className="newsletter"><div className="newsletter-inner"><span className="newsletter-icon"><Mail/></span><div><span>LISTA VIP</span><h2>Receba ofertas antes de todo mundo.</h2><p>Cadastre-se para acompanhar as novidades da temporada.</p></div><form onSubmit={event=>{event.preventDefault();setEmail('');notify('Cadastro demonstrativo: conecte um serviço de email para ativá-lo.')}}><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Seu melhor e-mail" aria-label="Seu e-mail" required/><button type="submit">QUERO RECEBER <ArrowRight size={16}/></button></form><small>Cadastro de demonstração. Nenhum email será armazenado ou enviado.</small></div></section> }

function Snowfall() { return <div className="snowfall" aria-hidden="true">{Array.from({length:12},(_,i)=><Snowflake key={i} style={{left:`${(i*17)%100}%`,animationDelay:`-${i*1.8}s`,animationDuration:`${12+(i%5)*3}s`,opacity:.16+(i%3)*.08}}/>)}</div> }

function HomePage({ onCategory, ...props }) { return <><OpeningBannerCarousel/><Hero/><CategoryRail onCategory={onCategory}/><FlashDeals {...props}/><GamesSection {...props}/><AppliancesSection {...props}/><GiftGuide/><Benefits/><Newsletter notify={props.notify}/></> }

function CatalogPage({ route, selectedCategory = 'Todas', ...props }) {
  const [category,setCategory]=useState(selectedCategory)
  useEffect(()=>setCategory(selectedCategory),[selectedCategory])
  const appliances=route==='/eletrodomesticos'
  const games=route==='/games'
  const accessories=route==='/acessorios-tecnologia'
  const title=games?'Games':appliances?'Eletrodomésticos':accessories?'Acessórios e Tecnologia':route==='/natal'?'Presentes de Natal':route==='/black-friday'?'Black Friday 2026':'Anúncios e produtos'
  const filtered=products.filter(p=>(games?p.tags.includes('games'):appliances?p.category==='Eletrodomésticos':accessories?p.category==='Acessórios e Tecnologia':route==='/natal'?p.tags.includes('natal'):route==='/black-friday'?p.oldPrice!=null:true)&&(appliances||games||accessories||category==='Todas'||p.category===category))
  const intro=games?'Jogos e acessórios para PlayStation e Nintendo.':appliances?'Conheça nossa seleção de eletrodomésticos para casa e para presentear.':accessories?'Smartwatches e acessórios de tecnologia para presentear.':'Veja detalhes, composição e especificações de cada anúncio.'
  return <main className="catalog-page page-container"><div className="catalog-hero"><span>CATÁLOGO EDITÁVEL · NATAL 2026</span><h1>{title}</h1><p>{intro}</p></div><div className="filter-bar"><span>{filtered.length} anúncios</span>{!appliances&&!games&&<label><span>Categoria</span><select value={category} onChange={e=>setCategory(e.target.value)}><option>Todas</option>{categories.map(c=><option key={c.name}>{c.name}</option>)}</select><ChevronDown size={15}/></label>}</div>{filtered.length ? <ProductGrid list={filtered} {...props}/> : <div className="appliances-empty catalog-empty"><strong>{appliances?'Novidades em breve':'Nenhum produto nesta categoria'}</strong><p>{appliances?'Os anúncios de eletrodomésticos serão exibidos assim que forem adicionados ao catálogo.':'Experimente outra categoria ou volte mais tarde.'}</p></div>}<p className="catalog-disclaimer">Os valores e links de compra precisam estar preenchidos e conferidos no catálogo.</p></main>
}

function SearchPage({ query, ...props }) { const found=products.filter(p=>`${p.name} ${p.category} ${p.detail} ${p.description}`.toLowerCase().includes(query.toLowerCase())); return <main className="catalog-page page-container"><div className="catalog-hero"><span>BUSCA</span><h1>Resultados para “{query}”</h1></div><ProductGrid list={found} {...props}/>{!found.length&&<p>Nenhum produto encontrado.</p>}</main> }

function ProductReviews({ product }) {
  const [rating, setRating] = useState(0)
  return <section className="product-reviews page-container" aria-labelledby="reviews-title">
    <div className="reviews-heading">
      <span className="eyebrow">AVALIAÇÃO DO PRODUTO</span>
      <h2 id="reviews-title">Avalie este produto</h2>
      <p>Ainda não há avaliações públicas. Escolha sua nota de 1 a 5 estrelas.</p>
    </div>
    <div className="rating-input">
      <div className="rating-stars" aria-label={rating ? `Sua nota: ${rating} de 5 estrelas` : 'Nenhuma nota selecionada'}>
        {Array.from({length:5},(_,index)=><Star key={index} size={24} fill={rating>index?'currentColor':'none'}/>)}
      </div>
      <label htmlFor={`rating-${product.id}`}>{rating ? `${rating} de 5 estrelas` : 'Selecione uma nota'}</label>
      <input id={`rating-${product.id}`} type="range" min="0" max="5" step="1" value={rating} onChange={event=>setRating(Number(event.target.value))} aria-valuetext={rating ? `${rating} de 5 estrelas` : 'Sem nota'}/>
      <small>Sua escolha é apenas uma prévia local: não será publicada nem somada a outras avaliações.</small>
    </div>
    <p className="reviews-integrity">Notas e quantidades de vendas só serão exibidas quando houver dados reais e verificáveis.</p>
  </section>
}

function ProductPage({ product, addToCart }) { const [active,setActive]=useState(0); const [zoomOpen,setZoomOpen]=useState(false); const [color,setColor]=useState(product?.variants?.colors?.[0]||''); const [model,setModel]=useState(product?.variants?.models?.[0]||''); const colorImages=product?.variants?.colorImages; const displayImages=colorImages?.[color]||product?.images||[]; const voltageOptions=product?.variants?.voltageOptions||[]; const [voltage,setVoltage]=useState(voltageOptions[0]||product?.variants?.voltage||''); const [giftWrap,setGiftWrap]=useState(false); const basePrice=product?.variants?.colorPrices?.[color]??product?.price; const allowsGiftWrap=['Presentes','Acessórios e Tecnologia'].includes(product?.category); const selectedPrice=basePrice+(giftWrap&&allowsGiftWrap?15:0); const colorOldPrices=product?.variants?.colorOldPrices; const oldPriceForColor=colorOldPrices&&Object.prototype.hasOwnProperty.call(colorOldPrices,color)?colorOldPrices[color]:product?.oldPrice; const selectedOldPrice=oldPriceForColor==null?null:oldPriceForColor+(giftWrap&&allowsGiftWrap?15:0); useEffect(()=>{if(!zoomOpen)return; const onKeyDown=event=>{if(event.key==='Escape')setZoomOpen(false); if(event.key==='ArrowRight')setActive(index=>(index+1)%displayImages.length); if(event.key==='ArrowLeft')setActive(index=>(index-1+displayImages.length)%displayImages.length)}; const previousOverflow=document.body.style.overflow; document.body.style.overflow='hidden'; window.addEventListener('keydown',onKeyDown); return()=>{document.body.style.overflow=previousOverflow; window.removeEventListener('keydown',onKeyDown)}},[zoomOpen,displayImages.length]); if(!product)return <main className="catalog-page page-container"><h1>Anúncio não encontrado</h1><Link to="/cupons" className="button button-red">VER CATÁLOGO</Link></main>; return <main className="product-detail-page page-container"><Link to="/cupons" className="back-link"><ArrowLeft size={15}/> VOLTAR AO CATÁLOGO</Link><div className="product-detail-layout"><section><button type="button" className="product-image-trigger" onClick={()=>setZoomOpen(true)} aria-label={`Ampliar imagem ${active+1}: ${displayImages[active].alt}`}><img className="product-detail-image" src={displayImages[active].src} alt={displayImages[active].alt}/><span className="zoom-hint">CLIQUE PARA AMPLIAR</span></button><div className="product-thumbnails">{displayImages.map((image,index)=><button key={image.src} className={active===index?'selected':''} onClick={()=>setActive(index)} aria-label={`Ver imagem ${index+1}`}><img src={image.src} alt=""/></button>)}</div></section><section className="product-detail-copy"><span className="eyebrow">{product.category} · NATAL 2026</span><h1>{product.name}</h1><p className="product-detail-intro">{product.detail}</p>{product.oldPrice&&<del className="detail-old-price">De {money(selectedOldPrice)}</del>}<strong className="sale-price">{product.price == null ? 'Preço a definir' : money(selectedPrice)}</strong>{product.oldPrice&&<small className="detail-savings">Economize {money(selectedOldPrice-selectedPrice)}</small>}{product.variants&&<div className="product-variants">{product.variants.models&&<label className="model-select">Modelo escolhido<select value={model} onChange={event=>setModel(event.target.value)}>{product.variants.models.map(option=><option key={option} value={option}>{option}</option>)}</select></label>}{product.variants.colors&&<fieldset><legend>{product.variants.colorLabel||'Cor das luzes'}: <b>{color}</b></legend><div className="variant-options">{product.variants.colors.map(option=><button type="button" key={option} className={color===option?'selected':''} aria-pressed={color===option} onClick={()=>{setColor(option);setActive(0)}}>{option}</button>)}</div></fieldset>}{(voltageOptions.length>0||product.variants.voltage)&&<fieldset><legend>Voltagem: <b>{voltage||'Escolha'}</b></legend><div className="variant-options">{voltageOptions.length ? voltageOptions.map(option=><button type="button" key={option} className={voltage===option?'selected':''} aria-pressed={voltage===option} onClick={()=>setVoltage(option)}>{option}</button>) : <button type="button" className="selected" aria-pressed="true">{product.variants.voltage}</button>}</div></fieldset>}</div>}{allowsGiftWrap&&<label className="gift-wrap-option"><input type="checkbox" checked={giftWrap} onChange={event=>setGiftWrap(event.target.checked)}/><span><b>Embrulho para presente</b><small>Caixa e papel de presente · + R$ 15,00</small></span></label>}<p className="catalog-disclaimer">Consulte disponibilidade e entrega no anúncio de compra.</p>{product.purchaseUrl ? <a className="button button-red" href={product.purchaseUrl} target="_blank" rel="noopener noreferrer">IR PARA O ANÚNCIO <ArrowRight size={17}/></a> : product.price != null ? <button className="button button-red" onClick={()=>addToCart(product.id,{color,model,voltage,giftWrap,unitPrice:selectedPrice})}><ShoppingCart size={17}/> ADICIONAR AO CARRINHO</button> : <button className="button button-red" disabled>PREÇO A CONFIGURAR</button>}<div className="product-description"><h2>Descrição</h2>{product.description.split('\n').filter(Boolean).map((line,index)=><p key={index}>{line}</p>)}</div>{product.specs&&<section className="product-facts"><h2>Especificações técnicas</h2>{product.specs.map(([label,value])=><div key={label}><b>{label}</b><span>{value}</span></div>)}</section>}{product.care&&<section className="product-facts"><h2>Cuidados</h2><ul>{product.care.map(line=><li key={line}>{line}</li>)}</ul></section>}{product.included&&<section className="product-facts"><h2>Itens inclusos</h2><ul>{product.included.map(line=><li key={line}>{line}</li>)}</ul></section>}{product.composition&&<section className="product-facts"><h2>Composição informada</h2><ul>{product.composition.map(line=><li key={line}>{line}</li>)}</ul></section>}{product.notes&&<section className="product-facts"><h2>Informações importantes</h2><ul>{product.notes.map(line=><li key={line}>{line}</li>)}</ul></section>}</section></div><ProductReviews product={product}/>{zoomOpen&&<div className="image-lightbox" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setZoomOpen(false)}}><section className="image-lightbox-dialog" role="dialog" aria-modal="true" aria-label={`Imagem ${active+1} de ${displayImages.length}: ${product.name}`}><button type="button" className="lightbox-close" onClick={()=>setZoomOpen(false)} aria-label="Fechar imagem ampliada"><X size={22}/></button><img src={displayImages[active].src} alt={displayImages[active].alt}/><span className="lightbox-position">{active+1} / {displayImages.length}</span>{displayImages.length>1&&<><button type="button" className="lightbox-arrow lightbox-prev" onClick={()=>setActive(index=>(index-1+displayImages.length)%displayImages.length)} aria-label="Imagem anterior"><ArrowLeft size={22}/></button><button type="button" className="lightbox-arrow lightbox-next" onClick={()=>setActive(index=>(index+1)%displayImages.length)} aria-label="Próxima imagem"><ArrowRight size={22}/></button></>}</section></div>}</main> }
function FavoritesPage({favorites,...props}) { const list=products.filter(p=>favorites.includes(p.id)); return <main className="catalog-page page-container"><div className="catalog-hero"><span>SEUS FAVORITOS</span><h1>Lista de desejos</h1><p>Os favoritos ficam guardados apenas neste navegador.</p></div>{list.length?<ProductGrid list={list} {...props}/>:<div className="empty-cart"><Heart size={35}/><h2>Sua lista está vazia</h2><p>Use o coração nos produtos para guardar seus preferidos.</p><Link to="/black-friday" className="button button-red">VER OFERTAS</Link></div>}</main> }

const cartLineKey=item=>[item.id,item.model||'',item.color||'',item.voltage||'',item.giftWrap?'gift':'no-gift'].join(':')
function CartPage({cart,setCart}) {
 const entries=cart.map(item=>({...item,product:products.find(p=>p.id===item.id)})).filter(x=>x.product)
 const total=entries.reduce((sum,item)=>sum+(cartLineUnitPrice(item,item.product)??0)*item.quantity,0)
 const update=(entry,n)=>setCart(items=>n<1?items.filter(x=>cartLineKey(x)!==cartLineKey(entry)):items.map(x=>cartLineKey(x)===cartLineKey(entry)?{...x,quantity:Math.min(10,n)}:x))
 const canCheckout=entries.length>0&&entries.every(entry=>entry.product.price!=null)
 return <main className="cart-page page-container"><Link to="/cupons" className="back-link"><ArrowLeft size={15}/> CONTINUAR VENDO ANÚNCIOS</Link><h1>Seu carrinho</h1><p className="catalog-disclaimer">Revise os itens e avance para informar entrega e pagamento. O preço final será recalculado com segurança pelo servidor.</p><div className="cart-layout"><section className="cart-items">{entries.length?entries.map(entry=>{const {id,quantity,product}=entry;const unit=cartLineUnitPrice(entry,product);return <article className="cart-item" key={cartLineKey(entry)}><img src={product.image} alt=""/><div><h2>{product.name}</h2><span>{unit==null?'Preço a definir':money(unit)}</span>{(entry.model||entry.color||entry.voltage||entry.giftWrap)&&<small className="cart-variant">{entry.model?'Modelo: '+entry.model:entry.color?'Cor: '+entry.color:''} {entry.voltage&&'· '+entry.voltage} {entry.giftWrap&&'· Embalagem para presente (+ R$ 15,00)'}</small>}</div><div className="quantity-control"><button onClick={()=>update(entry,quantity-1)} aria-label="Diminuir"><Minus size={14}/></button><b>{quantity}</b><button onClick={()=>update(entry,quantity+1)} aria-label="Aumentar"><Plus size={14}/></button></div><strong>{unit==null?'—':money(unit*quantity)}</strong><button className="remove-item" onClick={()=>update(entry,0)} aria-label="Remover item"><X/></button></article>}):<div className="empty-cart"><ShoppingBag size={35}/><h2>Seu carrinho está vazio</h2><Link to="/cupons" className="button button-red">VER ANÚNCIOS</Link></div>}</section><aside className="order-summary"><span>RESUMO</span><div><b>Subtotal</b><strong>{money(total)}</strong></div><p>Frete e prazo ainda não são calculados por esta vitrine; confirme esses valores antes de concluir o pedido.</p>{canCheckout?<Link className="button button-red" to="/checkout">FINALIZAR COMPRA <ArrowRight size={16}/></Link>:<button className="button button-red" disabled>FINALIZAR COMPRA</button>}</aside></div></main>
}

function CheckoutPage({cart,setCart}) {
 const entries=cart.map(item=>({...item,product:products.find(p=>p.id===item.id)})).filter(x=>x.product)
 const [payment,setPayment]=useState('pix')
 const [form,setForm]=useState({fullName:'',email:'',phone:'',cpf:'',zipCode:'',street:'',number:'',complement:'',neighborhood:'',city:'',state:''})
 const [working,setWorking]=useState(false)
 const [error,setError]=useState('')
 const [pix,setPix]=useState(null)
 const [paymentStatus,setPaymentStatus]=useState('')
 const [copied,setCopied]=useState(false)
 const [requestId,setRequestId]=useState('')
 const subtotalCents=entries.reduce((sum,entry)=>sum+Math.round((cartLineUnitPrice(entry,entry.product)??0)*100)*entry.quantity,0)
 const discountCents=payment==='pix'?Math.round(subtotalCents*.25):0
 const totalCents=subtotalCents-discountCents
 const setField=(key,value)=>setForm(current=>({...current,[key]:value}))
 const canCheckout=entries.length>0&&entries.every(entry=>entry.product.price!=null)
 useEffect(()=>{
  if(!pix?.paymentId||!pix?.email)return
  let active=true
  const check=async()=>{try{const query=new URLSearchParams({paymentId:pix.paymentId,email:pix.email});const response=await fetch('/.netlify/functions/create-checkout?'+query.toString(),{cache:'no-store'});const data=await response.json();if(!active||!response.ok)return;if(data.status==='approved'){setPaymentStatus('Pagamento Pix aprovado.');window.clearInterval(timer)}else if(['rejected','cancelled','refunded'].includes(data.status)){setPaymentStatus('O gateway informou o status: '+data.status_detail+'. Se precisar, gere um novo Pix.');window.clearInterval(timer)}else setPaymentStatus('Aguardando confirmação do Pix…')}catch{}}
  const timer=window.setInterval(check,8000);check()
  return()=>{active=false;window.clearInterval(timer)}
 },[pix?.paymentId,pix?.email,setCart])
 const submit=async(event)=>{
  event.preventDefault();setError('');setCopied(false)
  if(!canCheckout){setError('Remova ou substitua os itens sem preço definido antes de continuar.');return}
  setWorking(true)
  try{
   const id=requestId||(window.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(16).slice(2))
   setRequestId(id)
   const payload={method:payment,requestId:id,customer:{...form,cpf:form.cpf.replace(/\D/g,'')},items:cart.map(({id,quantity,color,model,voltage,giftWrap})=>({id,quantity,color,model,voltage,giftWrap:Boolean(giftWrap)}))}
   const response=await fetch('/.netlify/functions/create-checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
   const data=await response.json().catch(()=>({}))
   if(!response.ok)throw new Error(data.error||'Não foi possível iniciar o pagamento. Tente novamente.')
   if(payment==='card'&&data.checkoutUrl){window.location.assign(data.checkoutUrl);return}
   if(payment==='pix'&&data.paymentId){setPix({...data,email:form.email});setPaymentStatus('Aguardando confirmação do Pix…');setRequestId('');return}
   throw new Error('O gateway respondeu sem os dados de pagamento esperados.')
  }catch(err){setError(err.message||'Falha ao conectar com o gateway.')}
  finally{setWorking(false)}
 }
 const copyPix=async()=>{try{await navigator.clipboard.writeText(pix?.qrCode||'');setCopied(true)}catch{setCopied(false)}}
 if(!entries.length&&!pix)return <main className="checkout-page page-container"><div className="empty-cart"><ShoppingBag size={35}/><h1>Seu carrinho está vazio</h1><Link to="/cupons" className="button button-red">VER ANÚNCIOS</Link></div></main>
 return <main className="checkout-page page-container"><Link to="/carrinho" className="back-link"><ArrowLeft size={15}/> VOLTAR AO CARRINHO</Link><span className="eyebrow checkout-eyebrow">COMPRA SEGURA</span><h1>Finalizar compra</h1><p className="checkout-intro">Informe os dados para entrega e escolha como pagar. Os preços são conferidos novamente no servidor antes de gerar a cobrança.</p>
  <div className="checkout-layout">
   <form className="checkout-form" onSubmit={submit}>
    <section className="checkout-panel"><h2>1. Seus dados</h2><div className="checkout-fields"><label>Nome completo<input autoComplete="name" required maxLength={120} value={form.fullName} onChange={e=>setField('fullName',e.target.value)} placeholder="Nome e sobrenome"/></label><label>E-mail<input type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={e=>setField('email',e.target.value)} placeholder="voce@email.com"/></label><label>Celular com DDD<input type="tel" autoComplete="tel" inputMode="tel" required value={form.phone} onChange={e=>setField('phone',e.target.value.replace(/[^0-9()+ -]/g,'').slice(0,20))} placeholder="(11) 99999-9999"/></label><label>CPF {payment==='pix'&&<small>necessário para gerar Pix</small>}<input autoComplete="off" inputMode="numeric" required={payment==='pix'} value={form.cpf} onChange={e=>setField('cpf',e.target.value.replace(/\D/g,'').slice(0,11))} placeholder="Somente números"/></label></div></section>
    <section className="checkout-panel"><h2>2. Endereço de entrega</h2><div className="checkout-fields checkout-address"><label>CEP<input autoComplete="postal-code" inputMode="numeric" required value={form.zipCode} onChange={e=>setField('zipCode',e.target.value.replace(/\D/g,'').slice(0,8))} placeholder="00000000"/></label><label>Rua / avenida<input autoComplete="address-line1" required maxLength={120} value={form.street} onChange={e=>setField('street',e.target.value)} placeholder="Logradouro"/></label><label>Número<input autoComplete="address-line2" required maxLength={20} value={form.number} onChange={e=>setField('number',e.target.value)} placeholder="Número"/></label><label>Complemento<input maxLength={80} value={form.complement} onChange={e=>setField('complement',e.target.value)} placeholder="Apto, bloco (opcional)"/></label><label>Bairro<input required maxLength={80} value={form.neighborhood} onChange={e=>setField('neighborhood',e.target.value)}/></label><label>Cidade<input autoComplete="address-level2" required maxLength={80} value={form.city} onChange={e=>setField('city',e.target.value)}/></label><label>UF<input autoComplete="address-level1" required maxLength={2} value={form.state} onChange={e=>setField('state',e.target.value.toUpperCase())} placeholder="SP"/></label></div><p className="checkout-note">Frete e prazo não estão integrados ao catálogo e não entram neste total; confirme-os antes de concluir a compra.</p></section>
    <section className="checkout-panel"><h2>3. Forma de pagamento</h2><div className="checkout-payment-options"><label className={payment==='pix'?'checkout-payment-option selected':'checkout-payment-option'}><input type="radio" name="payment" value="pix" checked={payment==='pix'} onChange={()=>{setPayment('pix');setPix(null);setPaymentStatus('')}}/><span><b>Pix <em>25% OFF</em></b><small>Desconto aplicado ao subtotal e restrito ao pagamento Pix.</small></span></label><label className={payment==='card'?'checkout-payment-option selected':'checkout-payment-option'}><input type="radio" name="payment" value="card" checked={payment==='card'} onChange={()=>{setPayment('card');setPix(null);setPaymentStatus('')}}/><span><b>Cartão de crédito</b><small>Pagamento seguro na página do Mercado Pago; parcelamento disponível no gateway.</small></span></label></div><p className="checkout-privacy">CPF e dados de contato necessários à cobrança serão enviados ao Mercado Pago. Não guarde dados de cartão neste site. Consulte <Link to="/privacidade">Privacidade</Link>.</p></section>
    {error&&<p className="checkout-error" role="alert">{error}</p>}
    <button className="button button-red checkout-submit" disabled={!canCheckout||working||Boolean(pix)} type="submit">{working?'CONECTANDO AO GATEWAY…':payment==='pix'?'GERAR PIX COM 25% OFF':'IR PARA PAGAMENTO COM CARTÃO'} <ArrowRight size={17}/></button>
   </form>
   <aside className="checkout-summary"><span>RESUMO DO PEDIDO</span><div className="checkout-lines">{entries.map(entry=>{const unit=cartLineUnitPrice(entry,entry.product)??0;return <div className="checkout-line" key={cartLineKey(entry)}><div><b>{entry.product.name}</b><small>{entry.quantity} × {money(unit)}{entry.giftWrap?' · embalagem presente':''}</small>{(entry.color||entry.model||entry.voltage)&&<small>{[entry.color,entry.model,entry.voltage].filter(Boolean).join(' · ')}</small>}</div><strong>{money(unit*entry.quantity)}</strong></div>})}</div><div className="checkout-total-row"><span>Subtotal ({entries.reduce((sum,e)=>sum+e.quantity,0)} itens)</span><b>{money(subtotalCents/100)}</b></div>{payment==='pix'&&<div className="checkout-total-row checkout-discount"><span>Desconto Pix · 25%</span><b>− {money(discountCents/100)}</b></div>}<div className="checkout-grand-total"><span>Total {payment==='pix'?'no Pix':'no cartão'}</span><strong>{money(totalCents/100)}</strong></div><p>Frete não incluído: será confirmado com a entrega antes do envio.</p></aside>
  </div>
  {pix&&<section className="pix-result" aria-live="polite"><div><span className="eyebrow">PAGAMENTO PIX</span><h2>Escaneie o QR Code ou copie o código Pix</h2>{pix.qrCodeBase64&&<img src={'data:image/png;base64,'+pix.qrCodeBase64} alt="QR Code do pagamento Pix"/>}<textarea readOnly value={pix.qrCode||''} aria-label="Código Pix copia e cola"/><button type="button" className="button button-red" onClick={copyPix}>{copied?'CÓDIGO COPIADO':'COPIAR CÓDIGO PIX'} <Copy size={16}/></button><p role="status">{paymentStatus}</p>{paymentStatus.startsWith('Pagamento Pix aprovado')&&<Link to="/cupons" className="button button-outline">CONTINUAR COMPRANDO</Link>}</div></section>}
 </main>
}

function CartPage({cart,setCart}) {

function FAQPage() { const [form,setForm]=useState({subject:'',message:''});const [notice,setNotice]=useState('');const contact=import.meta.env.VITE_CONTACT_EMAIL||'';const submit=event=>{event.preventDefault();if(!contact){setNotice('O email de atendimento ainda não foi configurado. A mensagem permanece somente neste formulário.');return}const params=new URLSearchParams({subject:form.subject,body:form.message});window.location.href=`mailto:${encodeURIComponent(contact)}?${params.toString()}`};return <main className="catalog-page page-container"><span className="eyebrow">ATENDIMENTO</span><h1>Fale com a gente</h1><p className="catalog-disclaimer">Envie sua dúvida. O aplicativo de email será aberto quando o endereço de atendimento estiver configurado.</p><form className="contact-form" onSubmit={submit}><label>Assunto<input maxLength={120} required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Sobre o que é sua dúvida?"/></label><label>Sua mensagem<textarea maxLength={4000} rows={7} required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Escreva sua mensagem"/></label><button className="button button-red" type="submit">PREPARAR EMAIL <ArrowRight size={16}/></button>{notice&&<p role="status" className="catalog-disclaimer">{notice}</p>}<small>{contact?'O email abrirá no seu aplicativo; a página não armazena a mensagem.':'Defina VITE_CONTACT_EMAIL para ativar o envio.'}</small></form></main> }

const legalContent={ '/privacidade':{title:'Privacidade',text:'O carrinho e as preferências de cookies ficam neste navegador. Ao iniciar um pagamento, nome, e-mail, telefone e endereço de entrega, além do CPF para Pix, são enviados ao Mercado Pago para criar e processar a cobrança. Esta vitrine não armazena esses dados em uma base própria. Não informe dados de cartão neste site.'},'/cookies':{title:'Política de cookies',text:'O armazenamento local mantém o carrinho e as preferências neste navegador. Não há ferramentas de publicidade habilitadas nesta versão.'},'/diretrizes':{title:'Diretrizes da loja',text:'Consulte cada anúncio para descrição e especificações. Preços, disponibilidade, composição e condições de entrega devem ser confirmados no anúncio de compra.'} }
function LegalPage({route}) { return <main className="catalog-page page-container"><span className="eyebrow">INFORMAÇÕES</span><h1>{legalContent[route].title}</h1><p className="catalog-disclaimer">{legalContent[route].text}</p><Link to="/" className="button button-outline">VOLTAR À LOJA</Link></main> }

function CookiePreferences({close}) { const save=()=>{try{localStorage.setItem(CONSENT_KEY,JSON.stringify({essential:true,savedAt:new Date().toISOString()}))}catch{}close()};return <div className="modal-backdrop"><section className="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title"><Cookie/><button className="modal-close" onClick={close} aria-label="Fechar"><X/></button><span className="eyebrow">SUA PRIVACIDADE</span><h2 id="cookie-title">Cookies essenciais</h2><p>Usamos armazenamento local para manter o carrinho e suas preferências neste dispositivo. Nenhuma ferramenta de publicidade está ativa.</p><div className="cookie-links"><Link to="/privacidade" onClick={close}>Privacidade</Link><Link to="/cookies" onClick={close}>Cookies</Link><Link to="/diretrizes" onClick={close}>Diretrizes</Link></div><button className="button button-red" onClick={save}>ENTENDI</button></section></div> }

function Footer({onCookies}) { return <footer className="site-footer"><div className="footer-main page-container"><div className="footer-brand"><Link to="/" className="wordmark"><span className="brand-glyph"><img className="brand-logo" src="/products/vitrine-mark.svg" alt=""/></span><span>VITRINE<span className="gold-word">NATAL</span><small>BLACK FRIDAY 2026</small></span></Link><p>Anúncios de produtos para a temporada de Natal.</p><div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><Instagram/></a><a href="https://tiktok.com" aria-label="TikTok">♪</a></div></div><div className="footer-column"><b>ATENDIMENTO</b><Link to="/faq">Fale com a gente</Link><Link to="/diretrizes">Informações dos anúncios</Link><Link to="/privacidade">Privacidade</Link><button onClick={onCookies}>Preferências de cookies</button></div><div className="footer-column"><b>COMPRA</b><Link to="/cupons">Ver anúncios</Link><Link to="/carrinho">Carrinho</Link><span>Preço e checkout a configurar</span></div><div className="footer-column footer-security"><span><ShieldCheck/> NAVEGAÇÃO HTTPS</span><span><LockKeyhole/> DADOS LOCAIS NO NAVEGADOR</span><small>Fotos de produtos fornecidas pelo lojista.</small></div></div><div className="footer-bottom page-container"><span>© 2026 VITRINE NATAL · INFORMAÇÕES DO PRODUTO SUJEITAS A CONFIRMAÇÃO</span></div></footer> }

function BottomOfferBar() { return <div className="bottom-offer-bar"><span><b>NATAL 2026</b><small>Árvore, cesta e bolas de Natal</small></span><a href="#ofertas" onClick={e=>{e.preventDefault();document.getElementById('ofertas')?.scrollIntoView({behavior:'smooth'})}}>VER ANÚNCIOS <ArrowDown size={16}/></a></div> }

export default function App() {
  const [route,setRoute]=useState(window.location.pathname.replace(/\/$/,'')||'/')
  const [search,setSearch]=useState(new URLSearchParams(window.location.search).get('q')||'')
  const [cart,setCart]=useState(()=>{const value=safeRead(CART_KEY,[]);return Array.isArray(value)?value.filter(item=>products.some(p=>p.id===item.id)&&Number.isInteger(item.quantity)&&item.quantity>0&&item.quantity<=10):[]})
  const [favorites,setFavorites]=useState(()=>{const value=safeRead(FAVORITES_KEY,[]);return Array.isArray(value)?value.filter(id=>products.some(p=>p.id===id)):[]})
  const [selectedCategory,setSelectedCategory]=useState('Todas')
  const [toast,setToast]=useState('')
  const [cookieOpen,setCookieOpen]=useState(()=>safeRead(CONSENT_KEY,null)?.essential!==true)
  const count=useMemo(()=>cart.reduce((sum,item)=>sum+item.quantity,0),[cart])
  useEffect(()=>{const update=()=>{setRoute(window.location.pathname.replace(/\/$/,'')||'/');setSearch(new URLSearchParams(window.location.search).get('q')||'')};window.addEventListener('popstate',update);return()=>window.removeEventListener('popstate',update)},[])
  useEffect(()=>{try{localStorage.setItem(CART_KEY,JSON.stringify(cart))}catch{}},[cart])
  useEffect(()=>{try{localStorage.setItem(FAVORITES_KEY,JSON.stringify(favorites))}catch{}},[favorites])
  useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(timer)},[toast])
  const addToCart=(id,options={})=>{const entry={id,quantity:1,...options};setCart(items=>{const current=items.find(item=>cartLineKey(item)===cartLineKey(entry));return current?items.map(item=>cartLineKey(item)===cartLineKey(entry)?{...item,quantity:Math.min(item.quantity+1,10)}:item):[...items,entry]});setToast(`${products.find(p=>p.id===id)?.name} adicionado ao carrinho`)}
  const toggleFavorite=id=>setFavorites(items=>items.includes(id)?items.filter(x=>x!==id):[...items,id])
  const productProps={addToCart,cart,favorites,toggleFavorite,notify:setToast}
  const chooseCategory=name=>{setSelectedCategory(name);navigate(name==='Eletrodomésticos'?'/eletrodomesticos':'/cupons')}
  const productSlug=route.startsWith('/produto/')?route.slice('/produto/'.length):''
  const selectedProduct=products.find(product=>product.slug===productSlug)
  const page=route==='/'?<HomePage {...productProps} onCategory={chooseCategory}/>:['/black-friday','/natal','/cupons','/games','/eletrodomesticos','/acessorios-tecnologia'].includes(route)?<><CatalogPage route={route} selectedCategory={selectedCategory} {...productProps}/><Benefits/></>:route.startsWith('/produto/')?<ProductPage key={productSlug} product={selectedProduct} addToCart={addToCart}/>:route==='/buscar'?<SearchPage query={search} {...productProps}/>:route==='/favoritos'?<FavoritesPage favorites={favorites} {...productProps}/>:route==='/carrinho'?<CartPage cart={cart} setCart={setCart}/>:route==='/checkout'?<CheckoutPage cart={cart} setCart={setCart}/>:route==='/faq'?<FAQPage/>:legalContent[route]?<LegalPage route={route}/>:<main className="catalog-page page-container"><h1>Página não encontrada</h1><Link to="/" className="button button-red">VOLTAR À LOJA</Link></main>
  useEffect(()=>{const labels={'/':'Black Friday de Natal 2026','/black-friday':'Black Friday 2026','/natal':'Presentes de Natal 2026','/cupons':'Anúncios','/eletrodomesticos':'Eletrodomésticos','/games':'Games','/acessorios-tecnologia':'Acessórios e Tecnologia','/carrinho':'Carrinho','/checkout':'Finalizar compra','/favoritos':'Favoritos','/faq':'Atendimento','/privacidade':'Privacidade','/cookies':'Cookies','/diretrizes':'Diretrizes','/buscar':'Busca'};document.title=`${selectedProduct?.name||labels[route]||'Vitrine'} · Vitrine Natal`},[route,selectedProduct])
  return <><Header route={route} count={count} favoriteCount={favorites.length} onCookies={()=>setCookieOpen(true)} onAccount={()=>setToast('A conta de cliente será ativada quando a loja tiver autenticação segura.')} onFavorites={()=>navigate('/favoritos')} onSearch={value=>{setSearch(value);navigate(`/buscar?q=${encodeURIComponent(value)}`)}}/>{page}<Footer onCookies={()=>setCookieOpen(true)}/>{route==='/'&&<BottomOfferBar/>}{toast&&<div className="toast" role="status"><Check size={18}/>{toast}<Link to="/carrinho">VER CARRINHO</Link></div>}{cookieOpen&&<CookiePreferences close={()=>setCookieOpen(false)}/>}</>
}

