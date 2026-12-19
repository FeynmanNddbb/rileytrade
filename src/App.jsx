import { useEffect, useState } from 'react'
import './App.css'

const languages = [
  { code: 'en', name: 'English' },
  { code: 'zh', name: '简体中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
]
const languageStorageKey = 'riley-language-v2'

const translations = {
  en: {
    languageLabel: 'Select language', pageTitle: 'Riley | Trading + Sourcing',
    metaDescription: 'Tell Riley what you need. We help find the right products, connect with suppliers, and coordinate trading orders.',
    homeLabel: 'Riley home', contactDetails: 'Contact details', mainNavigation: 'Main navigation',
    navServices: 'Services', navProcess: 'How it works', navContact: 'Contact',
    heroEyebrow: 'TRADING + SOURCING', heroTitle: ['You name it.', 'We source it.'],
    heroDescription: 'Whatever your business needs, Riley helps you find the right product, connect with suppliers, and move your order forward.',
    heroCta: 'Tell us what you need', heroExplore: 'Explore our services',
    heroCaption: 'RILEY / TRADING + SOURCING',
    ribbon: ['PRODUCT SOURCING', 'SUPPLIER COORDINATION', 'LOGISTICS SUPPORT'],
    servicesEyebrow: 'WHAT WE DO', servicesTitle: ['From your first idea', 'to a ready-to-place order.'],
    servicesIntro: 'Riley is a trading and sourcing partner for businesses that need help finding products and getting the details in place.',
    services: [
      ['Product sourcing', 'Share the product, quantity, target price, and quality you have in mind. We look for options that fit your brief.'],
      ['Supplier coordination', 'We help compare specifications, samples, and quotes, then keep communication moving with your chosen supplier.'],
      ['Logistics support', 'We coordinate freight, delivery schedules, and shipment details so your order can reach its destination smoothly.'],
    ],
    processEyebrow: 'A SIMPLE PROCESS', processTitle: ['Clear steps.', 'Straight answers.'],
    processIntro: 'Tell us the goal. We will help you work out the next step.',
    steps: [
      ['Tell us what you need', 'Send a product link, photo, specification, or just an idea.'],
      ['Review your options', 'We come back with suitable products, supplier details, and a clear quote.'],
      ['Confirm and move ahead', 'Choose the option that works for you and we coordinate the order.'],
    ],
    contactEyebrow: 'START WITH A CONVERSATION', contactTitle: ['What are you', 'looking for?'],
    contactIntro: 'Send us a few details. We will take it from there.',
    contactNote: 'Tell us what you need. Riley will help you find it.',
    footerLabel: 'TRADING + SOURCING', copyright: '© 2026 RILEY',
  },
  zh: {
    languageLabel: '选择语言', pageTitle: 'Riley | 贸易与采购',
    metaDescription: '告诉 Riley 您的需求。我们协助寻找合适产品、对接供应商并协调采购订单。',
    homeLabel: 'Riley 首页', contactDetails: '联系方式', mainNavigation: '主导航',
    navServices: '服务内容', navProcess: '合作流程', navContact: '联系我们',
    heroEyebrow: '贸易与采购', heroTitle: ['您说需求，', '我们来寻源。'],
    heroDescription: '无论您的业务需要什么，Riley 都能协助寻找合适产品、对接供应商并推进订单。',
    heroCta: '告诉我们您的需求', heroExplore: '了解我们的服务',
    heroCaption: 'RILEY / 贸易与采购',
    ribbon: ['产品寻源', '供应商协调', '物流支持'],
    servicesEyebrow: '我们的服务', servicesTitle: ['从一个想法开始，', '到订单准备就绪。'],
    servicesIntro: 'Riley 为有产品采购需求的企业提供贸易与寻源支持，协助落实采购细节。',
    services: [
      ['产品寻源', '告诉我们产品、数量、目标价格和品质要求，我们会根据需求寻找合适选项。'],
      ['供应商协调', '我们协助比较规格、样品和报价，并与您选定的供应商保持沟通。'],
      ['物流支持', '我们协助协调运输安排、交货时间和发货细节，让订单顺利送达。'],
    ],
    processEyebrow: '简单三步', processTitle: ['流程清晰，', '沟通直接。'],
    processIntro: '告诉我们您的目标，我们会协助梳理下一步。',
    steps: [
      ['告诉我们您的需求', '发送产品链接、照片、规格，或简单描述您的想法。'],
      ['了解可选方案', '我们会提供合适的产品、供应商信息和清晰报价。'],
      ['确认并推进订单', '选择合适的方案，我们会协助协调订单。'],
    ],
    contactEyebrow: '从沟通开始', contactTitle: ['您正在寻找', '什么产品？'],
    contactIntro: '告诉我们一些需求细节，后续交给我们跟进。',
    contactNote: '告诉我们您的需求，Riley 会协助您寻找合适产品。',
    footerLabel: '贸易与采购', copyright: '© 2026 RILEY',
  },
  ja: {
    languageLabel: '言語を選択', pageTitle: 'Riley | 貿易・調達',
    metaDescription: 'Rileyにご要望をお聞かせください。最適な製品探し、サプライヤーとの連携、発注の調整をお手伝いします。',
    homeLabel: 'Riley ホーム', contactDetails: '連絡先', mainNavigation: 'メインナビゲーション',
    navServices: 'サービス', navProcess: 'ご利用の流れ', navContact: 'お問い合わせ',
    heroEyebrow: '貿易・調達', heroTitle: ['ご希望をお聞かせください。', '調達をお手伝いします。'],
    heroDescription: 'Rileyはお客様のニーズに合わせて製品を探し、サプライヤーと連携し、注文の進行をサポートします。',
    heroCta: 'ご要望をお聞かせください', heroExplore: 'サービスを見る',
    heroCaption: 'RILEY / 貿易・調達',
    ribbon: ['製品調達', 'サプライヤー調整', '物流サポート'],
    servicesEyebrow: 'サービス内容', servicesTitle: ['最初のアイデアから', '発注準備まで。'],
    servicesIntro: 'Rileyは製品探しから調達条件の調整まで、企業の貿易・調達をサポートします。',
    services: [
      ['製品調達', '製品、数量、目標価格、品質のご希望をお知らせください。条件に合う選択肢を探します。'],
      ['サプライヤー調整', '仕様、サンプル、見積もりの比較をお手伝いし、選定したサプライヤーとの連絡を調整します。'],
      ['物流サポート', '輸送手配、納期、出荷の詳細を調整し、ご注文がスムーズに届くようサポートします。'],
    ],
    processEyebrow: 'シンプルな流れ', processTitle: ['明確な手順。', '率直なご案内。'],
    processIntro: '目標をお聞かせください。次のステップを一緒に考えます。',
    steps: [
      ['ご要望をお聞かせください', '製品リンク、写真、仕様、またはアイデアをお送りください。'],
      ['選択肢を確認', '適した製品、サプライヤー情報、明確な見積もりをご案内します。'],
      ['確定して進行', '最適な選択肢をお選びいただき、注文を調整します。'],
    ],
    contactEyebrow: 'まずはご相談ください', contactTitle: ['お探しの製品を', 'お聞かせください。'],
    contactIntro: '詳細をお送りください。こちらからご案内します。',
    contactNote: 'ご要望をお聞かせください。Rileyが製品探しをお手伝いします。',
    footerLabel: '貿易・調達', copyright: '© 2026 RILEY',
  },
  ko: {
    languageLabel: '언어 선택', pageTitle: 'Riley | 무역 및 소싱',
    metaDescription: 'Riley에 필요한 사항을 알려 주세요. 적합한 제품을 찾고 공급업체와 연결해 주문 진행을 돕습니다.',
    homeLabel: 'Riley 홈', contactDetails: '연락처', mainNavigation: '주요 메뉴',
    navServices: '서비스', navProcess: '진행 방법', navContact: '문의하기',
    heroEyebrow: '무역 + 소싱', heroTitle: ['필요한 것을 말씀해 주세요.', '저희가 찾아드립니다.'],
    heroDescription: 'Riley는 비즈니스에 맞는 제품을 찾고 공급업체와 연결해 주문이 진행되도록 돕습니다.',
    heroCta: '필요한 내용을 알려 주세요', heroExplore: '서비스 살펴보기',
    heroCaption: 'RILEY / 무역 + 소싱',
    ribbon: ['제품 소싱', '공급업체 조율', '물류 지원'],
    servicesEyebrow: '제공 서비스', servicesTitle: ['첫 아이디어부터', '발주 준비까지.'],
    servicesIntro: 'Riley는 제품을 찾고 구매 세부 사항을 준비해야 하는 기업을 위한 무역 및 소싱 파트너입니다.',
    services: [
      ['제품 소싱', '제품, 수량, 목표 가격과 품질 기준을 알려 주시면 요청에 맞는 선택지를 찾아드립니다.'],
      ['공급업체 조율', '사양, 샘플, 견적 비교를 돕고 선택한 공급업체와 원활히 소통할 수 있도록 지원합니다.'],
      ['물류 지원', '운송 준비, 배송 일정, 출하 세부 사항을 조율해 주문이 원활히 도착하도록 돕습니다.'],
    ],
    processEyebrow: '간단한 진행 절차', processTitle: ['명확한 단계.', '솔직한 안내.'],
    processIntro: '목표를 알려 주시면 다음 단계를 함께 정리해 드립니다.',
    steps: [
      ['필요한 내용을 알려 주세요', '제품 링크, 사진, 사양 또는 아이디어를 보내 주세요.'],
      ['선택지를 확인하세요', '적합한 제품과 공급업체 정보, 명확한 견적을 안내해 드립니다.'],
      ['확정하고 진행하세요', '원하는 옵션을 선택하면 주문 조율을 도와드립니다.'],
    ],
    contactEyebrow: '대화부터 시작하세요', contactTitle: ['어떤 제품을', '찾고 계신가요?'],
    contactIntro: '몇 가지 세부 정보를 보내 주시면 이어서 도와드리겠습니다.',
    contactNote: '필요한 내용을 알려 주시면 Riley가 제품을 찾도록 돕겠습니다.',
    footerLabel: '무역 + 소싱', copyright: '© 2026 RILEY',
  },
  es: {
    languageLabel: 'Seleccionar idioma', pageTitle: 'Riley | Comercio y abastecimiento',
    metaDescription: 'Cuéntale a Riley qué necesitas. Te ayudamos a encontrar productos, contactar proveedores y coordinar pedidos comerciales.',
    homeLabel: 'Inicio de Riley', contactDetails: 'Datos de contacto', mainNavigation: 'Navegación principal',
    navServices: 'Servicios', navProcess: 'Cómo funciona', navContact: 'Contacto',
    heroEyebrow: 'COMERCIO + ABASTECIMIENTO', heroTitle: ['Dinos qué necesitas.', 'Nosotros lo buscamos.'],
    heroDescription: 'Sea lo que sea que necesite tu negocio, Riley te ayuda a encontrar el producto adecuado, conectar con proveedores y avanzar con tu pedido.',
    heroCta: 'Cuéntanos qué necesitas', heroExplore: 'Ver nuestros servicios',
    heroCaption: 'RILEY / COMERCIO + ABASTECIMIENTO',
    ribbon: ['ABASTECIMIENTO DE PRODUCTOS', 'COORDINACIÓN DE PROVEEDORES', 'APOYO LOGÍSTICO'],
    servicesEyebrow: 'QUÉ HACEMOS', servicesTitle: ['Desde tu primera idea', 'hasta un pedido listo.'],
    servicesIntro: 'Riley es un socio comercial y de abastecimiento para empresas que necesitan encontrar productos y concretar los detalles.',
    services: [
      ['Búsqueda de productos', 'Indícanos el producto, la cantidad, el precio objetivo y la calidad deseada. Buscaremos opciones adecuadas.'],
      ['Coordinación de proveedores', 'Te ayudamos a comparar especificaciones, muestras y ofertas, y facilitamos la comunicación con el proveedor elegido.'],
      ['Apoyo logístico', 'Coordinamos el transporte, los plazos de entrega y los detalles del envío para que tu pedido llegue sin contratiempos.'],
    ],
    processEyebrow: 'UN PROCESO SENCILLO', processTitle: ['Pasos claros.', 'Respuestas directas.'],
    processIntro: 'Cuéntanos tu objetivo. Te ayudaremos a definir el siguiente paso.',
    steps: [
      ['Cuéntanos qué necesitas', 'Envíanos un enlace, una foto, las especificaciones o simplemente una idea.'],
      ['Revisa las opciones', 'Te presentaremos productos adecuados, datos de proveedores y un presupuesto claro.'],
      ['Confirma y avancemos', 'Elige la opción que prefieras y coordinaremos el pedido.'],
    ],
    contactEyebrow: 'EMPECEMOS CONVERSANDO', contactTitle: ['¿Qué producto', 'estás buscando?'],
    contactIntro: 'Envíanos algunos detalles y nos encargaremos del resto.',
    contactNote: 'Cuéntanos qué necesitas. Riley te ayudará a encontrarlo.',
    footerLabel: 'COMERCIO + ABASTECIMIENTO', copyright: '© 2026 RILEY',
  },
  fr: {
    languageLabel: 'Choisir la langue', pageTitle: 'Riley | Commerce et approvisionnement',
    metaDescription: 'Présentez vos besoins à Riley. Nous vous aidons à trouver les bons produits, à contacter des fournisseurs et à coordonner vos commandes.',
    homeLabel: 'Accueil Riley', contactDetails: 'Coordonnées', mainNavigation: 'Navigation principale',
    navServices: 'Services', navProcess: 'Fonctionnement', navContact: 'Contact',
    heroEyebrow: 'COMMERCE + APPROVISIONNEMENT', heroTitle: ['Dites-nous ce qu’il vous faut.', 'Nous le trouvons.'],
    heroDescription: 'Quels que soient vos besoins professionnels, Riley vous aide à trouver le bon produit, à contacter des fournisseurs et à faire avancer votre commande.',
    heroCta: 'Parlez-nous de votre besoin', heroExplore: 'Découvrir nos services',
    heroCaption: 'RILEY / COMMERCE + APPROVISIONNEMENT',
    ribbon: ['RECHERCHE DE PRODUITS', 'COORDINATION DES FOURNISSEURS', 'SOUTIEN LOGISTIQUE'],
    servicesEyebrow: 'NOS SERVICES', servicesTitle: ['De votre première idée', 'à une commande prête.'],
    servicesIntro: 'Riley accompagne les entreprises dans la recherche de produits et la préparation de leurs achats.',
    services: [
      ['Recherche de produits', 'Indiquez le produit, la quantité, le prix cible et la qualité souhaitée. Nous chercherons des options adaptées.'],
      ['Coordination des fournisseurs', 'Nous comparons les spécifications, les échantillons et les devis, puis facilitons les échanges avec le fournisseur choisi.'],
      ['Accompagnement logistique', 'Nous coordonnons le transport, les délais de livraison et les détails d’expédition pour que votre commande arrive sans encombre.'],
    ],
    processEyebrow: 'UN PROCESSUS SIMPLE', processTitle: ['Des étapes claires.', 'Des réponses directes.'],
    processIntro: 'Exposez-nous votre objectif. Nous vous aiderons à définir la prochaine étape.',
    steps: [
      ['Expliquez-nous votre besoin', 'Envoyez un lien, une photo, des spécifications ou simplement une idée.'],
      ['Étudiez vos options', 'Nous vous proposerons des produits adaptés, des informations fournisseur et un devis clair.'],
      ['Confirmez et avançons', 'Choisissez l’option qui vous convient et nous coordonnerons la commande.'],
    ],
    contactEyebrow: 'COMMENÇONS PAR ÉCHANGER', contactTitle: ['Que recherchez-vous', 'exactement ?'],
    contactIntro: 'Envoyez-nous quelques détails. Nous prendrons le relais.',
    contactNote: 'Parlez-nous de votre besoin. Riley vous aidera à trouver le bon produit.',
    footerLabel: 'COMMERCE + APPROVISIONNEMENT', copyright: '© 2026 RILEY',
  },
}

function getInitialLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(languageStorageKey)
    if (translations[savedLanguage]) return savedLanguage
  } catch {
    // Storage may be unavailable; English is the default.
  }
  return 'en'
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  )
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage)
  const [heroSlides, setHeroSlides] = useState([])
  const [activeSlide, setActiveSlide] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [quote, setQuote] = useState({ product: '', quantity: '', destination: '', details: '' })
  const [quoteFeedback, setQuoteFeedback] = useState('')
  const copy = translations[language]

  const rfq = {
    en: ['Request a quote', 'Tell us about your product', 'Product / specifications', 'Estimated quantity', 'Destination country', 'Additional details (optional)', 'Prepare email', 'Your email app will open with the details prefilled.', 'Please enter a product and quantity.', 'Explore options'],
    zh: ['获取采购报价', '描述您的采购需求', '产品名称 / 规格', '预计采购数量', '目的国家 / 地区', '补充要求（选填）', '生成询价邮件', '将打开邮件应用并自动填写需求。', '请填写产品和采购数量。', '探索服务'],
    ja: ['お見積りを依頼', '製品のご希望', '製品・仕様', '予定数量', '仕向け国', '追加情報（任意）', 'メールで問い合わせ', 'メールアプリで内容を入力します。', '製品と数量を入力してください。', 'サービスを見る'],
    ko: ['견적 요청', '제품 정보를 알려주세요', '제품 / 사양', '예상 수량', '배송 국가', '추가 정보 (선택)', '이메일 작성', '이메일 앱에서 문의 내용을 확인하세요.', '제품과 수량을 입력하세요.', '서비스 살펴보기'],
    es: ['Solicitar presupuesto', 'Describe tu producto', 'Producto / especificaciones', 'Cantidad estimada', 'País de destino', 'Detalles adicionales (opcional)', 'Preparar correo', 'Se abrirá tu aplicación de correo.', 'Indica producto y cantidad.', 'Explorar servicios'],
    fr: ['Demander un devis', 'Décrivez votre produit', 'Produit / caractéristiques', 'Quantité estimée', 'Pays de destination', 'Informations supplémentaires (facultatif)', 'Préparer un e-mail', 'Votre application e-mail va s’ouvrir.', 'Indiquez le produit et la quantité.', 'Découvrir les services'],
  }[language]

  function sendQuote(event) {
    event.preventDefault()
    if (!quote.product.trim() || !quote.quantity.trim()) {
      setQuoteFeedback(rfq[8])
      return
    }
    const subject = encodeURIComponent('Riley sourcing enquiry — ' + quote.product.trim())
    const body = encodeURIComponent([
      'Product / specifications: ' + quote.product.trim(),
      'Estimated quantity: ' + quote.quantity.trim(),
      'Destination: ' + (quote.destination.trim() || 'Not specified'),
      'Other details: ' + (quote.details.trim() || 'Not specified'),
    ].join('\n'))
    setQuoteFeedback(rfq[7])
    window.location.href = 'mailto:contact@rileytrade.com?subject=' + subject + '&body=' + body
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = copy.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.metaDescription)
    try {
      window.localStorage.setItem(languageStorageKey, language)
    } catch {
      // Language selection still works for this visit if storage is unavailable.
    }
  }, [copy.metaDescription, copy.pageTitle, language])

  useEffect(() => {
    const controller = new AbortController()

    fetch(`${import.meta.env.BASE_URL}images.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load slider images')
        return response.json()
      })
      .then((images) => {
        setHeroSlides(Array.isArray(images) ? images.filter((image) => typeof image === 'string') : [])
        setActiveSlide(0)
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setHeroSlides([])
      })

  }, [])

  useEffect(() => {
    if (heroSlides.length > 0) {
      const preloaded = new Image()
      preloaded.src = heroSlides[(activeSlide + 1) % heroSlides.length]
    }
  }, [activeSlide, heroSlides])

  useEffect(() => {
    if (heroSlides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 6200)

    return () => window.clearInterval(interval)
  }, [heroSlides.length])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const revealAll = () => elements.forEach((element) => element.classList.add('is-visible'))

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealAll()
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
        <a className="wordmark header-brand" href="#home" aria-label={copy.homeLabel}>
          <img src={`${import.meta.env.BASE_URL}images/logo-kuan.png`} alt="" />
        </a>
        <div className="header-contact-details" aria-label={copy.contactDetails}>
          <span>contact@rileytrade.com</span>
          <span>+86 135 5494 1289</span>
        </div>
        <button className="menu-toggle" type="button" aria-controls="main-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((v) => !v)}>
          <span /><span /><span />
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} id="main-nav" aria-label={copy.mainNavigation} onClick={(event) => { if (event.target.closest('a')) setMenuOpen(false) }}>
          <a href="#services">{copy.navServices}</a>
          <a href="#process">{copy.navProcess}</a>
          <a href="#quote">{rfq[0]}</a>
          <a href="#contact">{copy.navContact}</a>
        </nav>
        <label className="language-control">
          <span className="visually-hidden">{copy.languageLabel}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label={copy.languageLabel}>
            {languages.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
          </select>
        </label>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-slides" aria-hidden="true">
            {heroSlides.map((image, index) => (
              <img
                className={`hero-image${activeSlide === index ? ' is-active' : ''}`}
                src={image}
                alt=""
                key={image}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            ))}
          </div>
          <div className="hero-overlay" />
          <div className="hero-content page-width">
            <span className="eyebrow hero-eyebrow">{copy.heroEyebrow}</span>
            <h1 id="hero-title">{copy.heroTitle[0]}<br />{copy.heroTitle[1]}</h1>
            <p>{copy.heroDescription}</p>
            <div className="hero-actions">
              <a className="button button-light" href="#quote">
                {copy.heroCta} <ArrowIcon />
              </a>
              <a className="hero-secondary" href="#services">{copy.heroExplore}</a>
            </div>
          </div>
          <div className="hero-caption page-width">
            <span>{copy.heroCaption}</span>
            {heroSlides.length > 1 && (
              <div className="slider-controls" aria-label="Hero images">
                {heroSlides.map((image, index) => (
                  <button key={image} type="button" className={activeSlide === index ? 'is-active' : ''} aria-label={`Show image ${index + 1}`} aria-current={activeSlide === index ? 'true' : undefined} onClick={() => setActiveSlide(index)} />
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="service-ribbon" aria-label={copy.servicesEyebrow} data-reveal>
          <span>{copy.ribbon[0]}</span>
          <i />
          <span>{copy.ribbon[1]}</span>
          <i />
          <span>{copy.ribbon[2]}</span>
        </div>

        <section className="services-section section-space" id="services">
          <div className="page-width">
            <div className="section-intro" data-reveal>
              <div>
                <span className="eyebrow">{copy.servicesEyebrow}</span>
                <h2>{copy.servicesTitle[0]}<br />{copy.servicesTitle[1]}</h2>
              </div>
              <p>{copy.servicesIntro}</p>
            </div>
            <div className="service-grid">
              {copy.services.map(([title, description], index) => (
                <article className="service-item" data-reveal key={index}>
                  <span className="service-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="service-rule" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-space" id="process">
          <div className="page-width process-layout">
            <div className="process-heading" data-reveal>
              <span className="eyebrow">{copy.processEyebrow}</span>
              <h2>{copy.processTitle[0]}<br />{copy.processTitle[1]}</h2>
              <p>{copy.processIntro}</p>
            </div>
            <div className="process-list">
              {copy.steps.map(([title, description], index) => (
                <article className="process-step" data-reveal key={index}>
                  <span className="step-number">0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <ArrowIcon />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-section section-space" id="quote">
          <div className="page-width quote-layout">
            <div className="quote-intro" data-reveal>
              <span className="eyebrow">{rfq[0]}</span>
              <h2>{rfq[1]}</h2>
              <p>{copy.contactIntro}</p>
              <a href="mailto:contact@rileytrade.com" className="quote-alternative">contact@rileytrade.com <ArrowIcon /></a>
            </div>
            <form className="quote-form" onSubmit={sendQuote} data-reveal>
              <label>{rfq[2]}<input name="product" value={quote.product} onChange={(event) => setQuote((v) => ({ ...v, product: event.target.value }))} required maxLength={200} /></label>
              <div className="quote-form-row">
                <label>{rfq[3]}<input name="quantity" value={quote.quantity} onChange={(event) => setQuote((v) => ({ ...v, quantity: event.target.value }))} required maxLength={100} /></label>
                <label>{rfq[4]}<input name="destination" value={quote.destination} onChange={(event) => setQuote((v) => ({ ...v, destination: event.target.value }))} maxLength={100} /></label>
              </div>
              <label>{rfq[5]}<textarea name="details" rows="4" value={quote.details} onChange={(event) => setQuote((v) => ({ ...v, details: event.target.value }))} maxLength={1500} /></label>
              <div className="quote-form-actions"><button type="submit" className="button button-dark">{rfq[6]} <ArrowIcon /></button><p role="status">{quoteFeedback}</p></div>
            </form>
          </div>
        </section>
        <section className="contact-section" id="contact">
          <div className="page-width contact-layout">
            <div className="contact-copy" data-reveal>
              <span className="eyebrow">{copy.contactEyebrow}</span>
              <h2>{copy.contactTitle[0]}<br />{copy.contactTitle[1]}</h2>
              <p>{copy.contactIntro}</p>
            </div>
            <div className="contact-details" data-reveal>
              <a className="contact-email" href="mailto:contact@rileytrade.com">
                contact@rileytrade.com <ArrowIcon />
              </a>
              <a className="contact-phone" href="tel:+8613554941289">+86 135 5494 1289</a>
              <span className="contact-note">{copy.contactNote}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="wordmark footer-wordmark" href="#home">Riley</a>
          <span>{copy.footerLabel}</span>
          <span>{copy.copyright}</span>
        </div>
      </footer>
    </>
  )
}

export default App
