import { useState, useEffect, useRef } from 'react'
import './App.css'

// Restaurant Data
const RESTAURANT = {
  name: "Daily Bistro",
  logo: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/logo/thumbnail_rBKlIpH-SsSfIcG-LTLlJox_H-c-N.png",
  hero: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/thumbnail_VeMuzQq-qewVDbx-AkGJxbY_x-U-D.jpeg",
  wifi: "Daily1503",
  currency: "€",
  email: "hola.dailybistro@gmail.com",
  address: "C/ de l'Historiador Diago, 20, Extramurs, 46007 València",
  instagram: "https://www.instagram.com/yourdailybistro/",
  tripAdvisor: "https://www.tripadvisor.com/Restaurant_Review-g1072497-d33017266-Reviews-Daily_Bistro-Valencia_d_Aneu_Province_of_Lleida_Catalonia.html",
  google: "https://maps.app.goo.gl/x9RTQsemX3N1oeZp6",
  menuInfo: "* Nuestros platos pueden contener alérgenos. Si tiene alguna alergia o intolerancia alimentaria, por favor, consulte con nuestro personal antes de realizar su pedido *",
  workTime: "09:00 – 16:30",
  workDays: "Lunes – Domingo"
}

const ALLERGEN_MAP = {
  1: "Gluten", 2: "Crustáceos", 3: "Huevos", 4: "Pescado", 5: "Cacahuete",
  6: "Soja", 7: "Leche", 8: "Frutos secos", 8.5: "Pecanas", 9: "Apio",
  10: "Mostaza", 11: "Sésamo", 12: "Sulfitos", 13: "Altramuces", 14: "Moluscos"
}

const CATEGORIES = [
  { id: "benedicts", name: "HUEVOS & BENEDICTS" },
  { id: "tostadas", name: "TOSTADAS & SÁNDWICHES" },
  { id: "favoritos", name: "FAVORITOS DEL DÍA" },
  { id: "dulces", name: "DULCES & POSTRES" }
]

const MENU_ITEMS = [
  {
    id: 1, name: "Benedict con salmón", price: 1350, category: "benedicts",
    description: "Brioche o gofre belga recién horneado, cubierto con huevos pochados, salmón curado, suave salsa holandesa y un toque de espinacas frescas.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_HCYGRjq-ZHAfHnh-yMbeMsw_P-i-B.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/HCYGRjq-ZHAfHnh-yMbeMsw.jpeg",
    allergens: [1, 3, 4, 7],
    labels: []
  },
  {
    id: 2, name: "Benedict con gambas", price: 1350, category: "benedicts",
    description: "Brioche o gofre belga a elección, huevo pochado, gambas, suave salsa holandesa, espinacas, salsa provenzal y cebollino",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_zlSUEmC-aBTwUAo-FlFBFJt_f-o-F.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/zlSUEmC-aBTwUAo-FlFBFJt.jpeg",
    allergens: [1, 3, 7, 2],
    labels: []
  },
  {
    id: 3, name: "Benedict con bacon", price: 1200, category: "benedicts",
    description: "Brioche o gofre belga recién horneado, cubierto con huevos pochados, crujiente bacon, suave salsa holandesa y un toque de espinacas frescas.",
    image: null,
    allergens: [1, 3, 7],
    labels: ["recommended"]
  },
  {
    id: 4, name: "Omelette con espárragos", price: 1000, category: "benedicts",
    description: "Tortilla hecha con dos huevos, espárragos verdes salteados, un toque de leche, parmesano rallado y una delicada salsa holandesa.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_AVWfgHq-CHGPvxo-uskVOGC_b-a-p.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/AVWfgHq-CHGPvxo-uskVOGC.jpeg",
    allergens: [3, 7, 11],
    labels: []
  },
  {
    id: 5, name: "Huevos turcos con hierbas y verdes", price: 1000, category: "benedicts",
    description: "Huevos escalfados sobre yogur griego cremoso con harissa casera, guisantes, tirabeques, espárragos y hierbas frescas.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_wqMkwGf-lblGiog-lmJKmKy_w-j-I.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/wqMkwGf-lblGiog-lmJKmKy.jpeg",
    allergens: [1, 8, 3, 11, 12, 7],
    labels: []
  },
  {
    id: 6, name: "Shakshuka", price: 1300, category: "benedicts",
    description: "Salsa de tomate picante, tomates pelati, mantequilla de ajo, pesto de cilantro, sobrasada, parmesano rallado, dos huevos.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_vjgSa-SCRAG-pIISF.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/nGHhkDi-DGICdvH-lIkQuXR.webp",
    allergens: [1, 3, 9, 11],
    labels: ["middle-spicy", "recommended"],
    extras: [{ name: "Extra huevo", price: 200 }]
  },
  {
    id: 7, name: "Tostada de aguacate", price: 800, category: "tostadas",
    description: "Pan integral, aguacate, tajín, limón, sal, queso parmesano, aceite de ajo y aceite de oliva",
    image: null,
    allergens: [1, 8, 7, 11],
    labels: [],
    extras: [
      { name: "huevo poché", price: 100 },
      { name: "huevos revueltos", price: 200 },
      { name: "Salmon", price: 350 },
      { name: "Bacon", price: 200 },
      { name: "Gambas", price: 350 }
    ]
  },
  {
    id: 8, name: "Tostada con tomate ricotta y pesto", price: 800, category: "tostadas",
    description: "Pan integral, pesto, aceite de ajo, tomates frescos, ricotta, sal y salsa provenzal",
    image: null,
    allergens: [1, 8, 7],
    labels: []
  },
  {
    id: 9, name: "Tostada con mix de setas y ricotta", price: 1000, category: "tostadas",
    description: "Pan integral, mix de setas (Enoki, Eringi, Setas ostra), aceite de trufa, queso ricotta, cebolla verde, queso parmesano, ajo, tomillo y aceite de ajo",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_JDoUMeL-edZZTNl-EewVHBD_R-X-z.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/JDoUMeL-edZZTNl-EewVHBD.jpeg",
    allergens: [1, 7, 3],
    labels: []
  },
  {
    id: 10, name: "Tuna melt sandwich", price: 1200, category: "tostadas",
    description: "",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_gmTdB-tVCxb-bmUcM.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/IznsIlk-GikehJL-JnCaiWp.webp",
    allergens: [1, 7],
    labels: []
  },
  {
    id: 11, name: "Club Sándwich", price: 1300, category: "tostadas",
    description: "Pollo, bacon, salsa César, col ramen, tomate, cebolla marinada, pan de molde, queso parmesano y cebolla verde. Se sirve con papas fritas",
    image: null,
    allergens: [1, 3, 4, 7, 10],
    labels: []
  },
  {
    id: 12, name: "Pastrami Sandwich", price: 1450, category: "tostadas",
    description: "Pan integral, pastrami, queso cheddar, salsa ruben, pepinillos, chile encurtido, cebolla encurtida y aceite de ajo.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_ieyUk-gYazu-DLSjN.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thGUNkl-DIXfmti-CZzFUhG.webp",
    allergens: [],
    labels: ["recommended"]
  },
  {
    id: 13, name: "Bowl Verde con Gambas", price: 1300, category: "favoritos",
    description: "Aguacate, espinaca, pepino, salsa yuzu, huevo, gambas.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_wLOdT-MHvow-fnPBe.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/bUOwmED-SxhsClw-QnlxHBr.webp",
    allergens: [3, 4],
    labels: [],
    extras: [
      { name: "Bacon", price: 200 },
      { name: "Salmon", price: 350 },
      { name: "Gambas", price: 350 }
    ]
  },
  {
    id: 14, name: "Pancake de calabacín con salmón y yogur griego", price: 1000, category: "favoritos",
    description: "",
    image: null,
    allergens: [],
    labels: []
  },
  {
    id: 15, name: "French toast o gofre belga con salsa de dulce de leche y mascarpone", price: 1200, category: "dulces",
    description: "Servido con plátano caramelizado, nueces pecanas y galleta triturada.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_zCwojng-GByLnHJ-pCTlmrw_v-H-J.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/zCwojng-GByLnHJ-pCTlmrw.jpeg",
    allergens: [1, 3, 7, 8, 8.5],
    labels: []
  },
  {
    id: 16, name: "French toast o gofre belga con frutos del bosque", price: 1200, category: "dulces",
    description: "Servido con yogur dulce, arándanos, frambuesa, nueces pecanas y sirope de arce.",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_UplstWJ-CXpqjvV-kPylmho_t-c-r.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/UplstWJ-CXpqjvV-kPylmho.jpeg",
    allergens: [1, 3, 7, 8],
    labels: []
  },
  {
    id: 17, name: "Tortitas de requesón (Syrnyky)", price: 1300, category: "dulces",
    description: "Syrnyky, yogur dulce, salsa de cereza",
    image: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/thumbnail_mmlGIDJ-CYGCwOA-boxETWG_C-T-v.jpeg",
    imageFull: "https://cdn-media.choiceqr.com/prod-eat-daily-bistro/menu/mmlGIDJ-CYGCwOA-boxETWG.jpeg",
    allergens: [1, 3, 7],
    labels: []
  },
  {
    id: 18, name: "Tarta de queso casera", price: 650, category: "dulces",
    description: "",
    image: null,
    allergens: [1, 3, 7, 12],
    labels: ["recommended"]
  }
]

// Helper functions
const formatPrice = (cents) => {
  const euros = Math.floor(cents / 100)
  const c = cents % 100
  return c === 0 ? `${euros}` : `${euros},${String(c).padStart(2, "0")}`
}

const labelIcon = (type) => {
  if (type === "recommended") return "⭐"
  if (type === "middle-spicy") return "🌶️"
  return ""
}

const labelText = (type) => {
  if (type === "recommended") return "Recomendado"
  if (type === "middle-spicy") return "Picante medio"
  return ""
}

// Components
function AllergenBadge({ code }) {
  const name = ALLERGEN_MAP[code] || `Alérgeno ${code}`
  return (
    <span className="allergen-badge">
      {name}
    </span>
  )
}

function ItemModal({ item, onClose }) {
  if (!item) return null
  const img = item.imageFull || item.image

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {img && (
          <div className="modal-image">
            <img src={img} alt={item.name} />
          </div>
        )}
        <div className="modal-body">
          <div className="modal-header">
            <h2>{item.name}</h2>
            <span className="modal-price">
              {formatPrice(item.price)} {RESTAURANT.currency}
            </span>
          </div>

          {item.labels?.length > 0 && (
            <div className="modal-labels">
              {item.labels.map((l, i) => (
                <span key={i} className={`label-badge label-${l}`}>
                  {labelIcon(l)} {labelText(l)}
                </span>
              ))}
            </div>
          )}

          {item.description && (
            <p className="modal-description">{item.description}</p>
          )}

          {item.allergens?.length > 0 && (
            <div className="modal-section">
              <p className="modal-section-title">Alérgenos:</p>
              <div className="allergen-list">
                {item.allergens.map((a, i) => <AllergenBadge key={i} code={a} />)}
              </div>
            </div>
          )}

          {item.extras?.length > 0 && (
            <div className="modal-section">
              <p className="modal-section-title">Extras:</p>
              {item.extras.map((ex, i) => (
                <div key={i} className="extra-row">
                  <span>{ex.name}</span>
                  <span>+{formatPrice(ex.price)} {RESTAURANT.currency}</span>
                </div>
              ))}
            </div>
          )}

          <button onClick={onClose} className="modal-close-btn">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}

function MenuItem({ item, onClick }) {
  return (
    <div className="menu-item" onClick={() => onClick(item)}>
      <div className="menu-item-content">
        <div className="menu-item-title">
          <span>{item.name}</span>
          {item.labels?.map((l, i) => (
            <span key={i} className="label-icon">{labelIcon(l)}</span>
          ))}
        </div>
        {item.description && (
          <p className="menu-item-description">{item.description}</p>
        )}
        <span className="menu-item-price">
          {formatPrice(item.price)} {RESTAURANT.currency}
        </span>
      </div>
      {item.image && (
        <div className="menu-item-image">
          <img src={item.image} alt={item.name} loading="lazy" />
        </div>
      )}
    </div>
  )
}

function CategorySection({ category, items, onItemClick }) {
  return (
    <div className="category-section">
      <h3 className="category-title">{category.name}</h3>
      {items.map((item) => (
        <MenuItem key={item.id} item={item} onClick={onItemClick} />
      ))}
    </div>
  )
}

function InfoDrawer({ open, onClose }) {
  if (!open) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="info-drawer" onClick={(e) => e.stopPropagation()}>
        <h3>Información</h3>
        <div className="info-content">
          <div className="info-item">
            <p className="info-label">HORARIO</p>
            <p className="info-value">{RESTAURANT.workTime}</p>
            <p className="info-value">{RESTAURANT.workDays}</p>
          </div>
          <div className="info-item">
            <p className="info-label">WIFI</p>
            <p className="info-value">{RESTAURANT.wifi}</p>
          </div>
          <div className="info-item">
            <p className="info-label">DIRECCIÓN</p>
            <p className="info-value">{RESTAURANT.address}</p>
          </div>
          <div className="info-item">
            <p className="info-label">EMAIL</p>
            <p className="info-value">{RESTAURANT.email}</p>
          </div>
          <div className="info-social">
            <a href={RESTAURANT.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={RESTAURANT.tripAdvisor} target="_blank" rel="noopener noreferrer">
              TripAdvisor
            </a>
            <a href={RESTAURANT.google} target="_blank" rel="noopener noreferrer">
              Google
            </a>
          </div>
        </div>
        <button onClick={onClose} className="info-close-btn">
          Cerrar
        </button>
      </div>
    </div>
  )
}

// Main App
export default function App() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id)
  const [selectedItem, setSelectedItem] = useState(null)
  const [showInfo, setShowInfo] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const categoryRefs = useRef({})

  const filteredItems = searchQuery.trim()
    ? MENU_ITEMS.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : MENU_ITEMS

  const scrollToCategory = (catId) => {
    setActiveCategory(catId)
    categoryRefs.current[catId]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.dataset.category)
          }
        })
      },
      { threshold: 0.5, rootMargin: '-100px 0px -50% 0px' }
    )

    Object.values(categoryRefs.current).forEach(el => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <img src={RESTAURANT.logo} alt={RESTAURANT.name} className="logo" />
        <h1>{RESTAURANT.name}</h1>
        <button className="info-btn" onClick={() => setShowInfo(true)}>
          ℹ️
        </button>
      </header>

      {/* Category Navigation */}
      <nav className="category-nav">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`nav-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => scrollToCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </nav>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar en el menú..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Menu Items */}
      <main className="main-content">
        {searchQuery.trim() ? (
          <div className="category-section">
            <h3 className="category-title">Resultados de búsqueda</h3>
            {filteredItems.map((item) => (
              <MenuItem key={item.id} item={item} onClick={setSelectedItem} />
            ))}
          </div>
        ) : (
          CATEGORIES.map(category => {
            const categoryItems = MENU_ITEMS.filter(i => i.category === category.id)
            return (
              <div
                key={category.id}
                ref={el => categoryRefs.current[category.id] = el}
                data-category={category.id}
              >
                <CategorySection
                  category={category}
                  items={categoryItems}
                  onItemClick={setSelectedItem}
                />
              </div>
            )
          })
        )}

        {/* Menu Info */}
        <div className="menu-info">
          <p>{RESTAURANT.menuInfo}</p>
        </div>
      </main>

      {/* Modals */}
      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      <InfoDrawer open={showInfo} onClose={() => setShowInfo(false)} />
    </div>
  )
}
