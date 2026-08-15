// ==========================================================================
// ABITE — Luxury Real Estate Interactive Engine (JavaScript)
// ==========================================================================

// ── State & Exchange Rates ──────────────────────────────────────────────
const STATE = {
  currency: 'USD', // USD, EUR, VES
  rates: { USD: 1.0, EUR: 0.92, VES: 42.5 },
  favorites: JSON.parse(localStorage.getItem('abite_favs') || '[]'),
  activeFilters: {
    tab: 'all', // all, sale, rent, featured
    category: 'all',
    keyword: '',
    location: '',
    type: '',
    priceRange: '',
    sort: 'featured',
  },
  activeModalPropId: null,
};

// ── Dataset of Properties (Using organized images/ folder) ──────────────
const PROPERTIES = {
  'pcard-1': {
    id: 'pcard-1',
    title: 'Townhouse en Terranova',
    category: 'townhouse',
    location: 'Terranova, Punto Fijo',
    fullLocation: 'Conjunto Residencial Terranova, Punto Fijo, Estado Falcón',
    mapQuery: 'Conjunto+Terranova+Punto+Fijo+Venezuela',
    priceUSD: 110000,
    pricePeriod: '',
    priceNote: 'Precio de Venta',
    status: 'sale',
    statusLabel: 'En Venta',
    featured: true,
    images: [
      'images/property_townhouse_1786645858036.jpg',
      'images/property_house_1786645877371.jpg',
      'images/property_apartment_1786645866984.jpg',
    ],
    specs: [
      { ico: '🛏️', val: '4 Habitaciones', lbl: 'Dormitorios' },
      { ico: '🚿', val: '4 Baños', lbl: 'Baños completos' },
      { ico: '📐', val: '395 m²', lbl: 'Área construida' },
      { ico: '🚗', val: '2 Puestos', lbl: 'Estacionamiento' },
      { ico: '🏊', val: 'Piscina Común', lbl: 'Amenidades' },
      { ico: '🛡️', val: 'Vigilancia 24/7', lbl: 'Seguridad' },
    ],
    desc: 'Exclusivo Townhouse en Terranova con acabados de primera, cocina americana moderna equipada, amplias áreas sociales y patio privado. Urbanismo privado de alta seguridad con áreas verdes y piscina.',
    features: [
      'Urbanización cerrada con garita 24/7',
      'Piscina comunitaria y canchas',
      'Cocina italiana de concepto abierto',
      'Habitación principal con vestier',
      'Tanque subterráneo de 10,000L',
      'Área de BBQ privada',
    ],
    agent: {
      name: 'Gustavo Andrade',
      role: 'Fundador & Asesor Legal',
      img: 'images/agent_gustavo_1786645920239.jpg',
      phone: '+584126682909',
    },
  },

  'pcard-2': {
    id: 'pcard-2',
    title: 'Casa Quinta en La Lagunita',
    category: 'casa',
    location: 'La Lagunita, Punto Fijo',
    fullLocation: 'La Lagunita, Punto Fijo, Estado Falcón',
    mapQuery: 'La+Lagunita+Punto+Fijo+Venezuela',
    priceUSD: 260000,
    pricePeriod: '',
    priceNote: 'Precio de Venta',
    status: 'sale',
    statusLabel: 'En Venta',
    featured: true,
    images: [
      'images/property_house_1786645877371.jpg',
      'images/property_townhouse_1786645858036.jpg',
      'images/property_apartment_1786645866984.jpg',
    ],
    specs: [
      { ico: '🛏️', val: '4 Habitaciones', lbl: 'Dormitorios' },
      { ico: '🚿', val: '5 Baños', lbl: 'Baños completos' },
      { ico: '📐', val: '480 m²', lbl: 'Área total' },
      { ico: '🏊', val: 'Piscina Privada', lbl: 'Exclusividad' },
      { ico: '🚗', val: '3 Puestos', lbl: 'Garaje Techado' },
      { ico: '⚡', val: 'Planta Eléctrica', lbl: 'Servicios' },
    ],
    desc: 'Majestuosa propiedad residencial en La Lagunita. Diseño vanguardista con techos de doble altura, piscina infinita privada, jardines tropicales y sistema de seguridad inteligente integral.',
    features: [
      'Piscina privada con cascada',
      'Planta eléctrica total',
      'Cocina gourmet con isla central',
      'Cuarto de servicio independiente',
      'Circuito cerrado de TV',
      'Estudio privado / Oficina ejecutiva',
    ],
    agent: {
      name: 'Norelis Mendez',
      role: 'Asesora Inmobiliaria Senior',
      img: 'images/agent_norelis_1786645930976.jpg',
      phone: '+584126682909',
    },
  },

  'pcard-3': {
    id: 'pcard-3',
    title: 'Apartamento Amoblado en Salamar',
    category: 'apartamento',
    location: 'Salamar, Punto Fijo',
    fullLocation: 'Conjunto Residencial Salamar, Punto Fijo, Estado Falcón',
    mapQuery: 'Conjunto+Salamar+Punto+Fijo+Venezuela',
    priceUSD: 100,
    pricePeriod: '/mes',
    priceNote: 'Alquiler Mensual',
    status: 'rent',
    statusLabel: 'En Alquiler',
    featured: false,
    images: [
      'images/property_apartment_1786645866984.jpg',
      'images/property_townhouse_1786645858036.jpg',
      'images/property_house_1786645877371.jpg',
    ],
    specs: [
      { ico: '🛏️', val: '3 Habitaciones', lbl: 'Dormitorios' },
      { ico: '🚿', val: '2 Baños', lbl: 'Baños completos' },
      { ico: '📐', val: '95 m²', lbl: 'Área útil' },
      { ico: '🛋️', val: '100% Amoblado', lbl: 'Equipamiento' },
      { ico: '🚗', val: '1 Puesto', lbl: 'Estacionamiento' },
      { ico: '🌐', val: 'Fibra Óptica', lbl: 'Conectividad' },
    ],
    desc: 'Hermoso apartamento completamente amoblado y climatizado en Conjunto Salamar. Ideal para ejecutivos o familias que buscan comodidad inmediata con servicios garantizados.',
    features: [
      'Amoblado y equipado por completo',
      'Internet fibra óptica de alta velocidad',
      'Aire acondicionado centralizado',
      'Estacionamiento asignado',
      'Excelente presión de agua',
      'Cerca de comercios y farmacias',
    ],
    agent: {
      name: 'Gustavo Andrade',
      role: 'Fundador & Asesor Legal',
      img: 'images/agent_gustavo_1786645920239.jpg',
      phone: '+584126682909',
    },
  },

  'pcard-4': {
    id: 'pcard-4',
    title: 'Local Comercial de Alto Impacto',
    category: 'local',
    location: 'Centro, Punto Fijo',
    fullLocation: 'Av. Bolívar con Calle Comercio, Centro, Punto Fijo',
    mapQuery: 'Centro+Punto+Fijo+Venezuela',
    priceUSD: 120000,
    pricePeriod: '',
    priceNote: 'Precio de Venta',
    status: 'sale',
    statusLabel: 'En Venta',
    featured: true,
    images: [
      'images/property_commercial_1786645910901.jpg',
      'images/property_apartment_1786645866984.jpg',
      'images/property_house_1786645877371.jpg',
    ],
    specs: [
      { ico: '📐', val: '480 m²', lbl: 'Superficie Comercial' },
      { ico: '🏪', val: 'Local Comercial', lbl: 'Tipo Inmueble' },
      { ico: '⚡', val: 'Luz Trifásica', lbl: 'Instalación' },
      { ico: '📦', val: 'Área de Carga', lbl: 'Logística' },
      { ico: '🚿', val: '2 Baterías Baño', lbl: 'Servicios' },
      { ico: '🏬', val: 'Alto Flujo', lbl: 'Ubicación' },
    ],
    desc: 'Extraordinario local comercial en esquina neurálgica del Centro de Punto Fijo. Fachada en vidrio templado, mezzanine para oficinas, depósito de mercancía y acometida trifásica.',
    features: [
      'Ubicación estratégica de altísimo flujo peatonal y vehicular',
      'Amplias vitrinas panorámicas',
      'Mezzanine administrativo con baño privado',
      'Depósito con acceso de carga independiente',
      'Tanque de agua con sistema hidroneumático',
      'Documentación lista para firma en registro',
    ],
    agent: {
      name: 'Felix Cardozo',
      role: 'Especialista en Bienes Comerciales',
      img: 'images/agent_gustavo_1786645920239.jpg',
      phone: '+584126682909',
    },
  },

  'pcard-5': {
    id: 'pcard-5',
    title: 'Villa Playera en Bahiamar',
    category: 'casa',
    location: 'Bahia, Bahía de los Taques',
    fullLocation: 'Bahía de los Taques, Estado Falcón',
    mapQuery: 'Bahia+de+los+Taques+Venezuela',
    priceUSD: 1000,
    pricePeriod: '/mes',
    priceNote: 'Alquiler Vacacional / Mensual',
    status: 'rent',
    statusLabel: 'En Alquiler',
    featured: true,
    images: [
      'images/property_house_1786645877371.jpg',
      'images/property_apartment_1786645866984.jpg',
      'images/property_commercial_1786645910901.jpg',
    ],
    specs: [
      { ico: '🛏️', val: '3 Habitaciones', lbl: 'Dormitorios' },
      { ico: '🚿', val: '3 Baños', lbl: 'Baños completos' },
      { ico: '🌊', val: 'Frente al Mar', lbl: 'Vista' },
      { ico: '📐', val: '125 m²', lbl: 'Área total' },
      { ico: '🍖', val: 'Área Parrillera', lbl: 'Exterior' },
      { ico: '🏖️', val: 'Acceso Playa', lbl: 'Entorno' },
    ],
    desc: 'Villa frente al mar caribe en la Bahía de los Taques. Atardeceres inigualables, terraza con vista panorámica, amplios ventanales y comodidades de playa completas.',
    features: [
      'Salida directa a la playa',
      'Terraza exterior con vista al atardecer',
      'Cocina equipada con barra desayunadora',
      'Área social de parrillera techada',
      'Estacionamiento para 2 vehículos',
      'Climatización integral split',
    ],
    agent: {
      name: 'Norelis Mendez',
      role: 'Asesora Inmobiliaria Senior',
      img: 'images/agent_norelis_1786645930976.jpg',
      phone: '+584126682909',
    },
  },

  'pcard-6': {
    id: 'pcard-6',
    title: 'Apartamento en San Román',
    category: 'apartamento',
    location: 'San Roman, Punto Fijo',
    fullLocation: 'Conjunto Residencial San Román, Punto Fijo, Estado Falcón',
    mapQuery: 'Conjunto+San+Roman+Punto+Fijo+Venezuela',
    priceUSD: 55000,
    pricePeriod: '',
    priceNote: 'Precio de Venta',
    status: 'sale',
    statusLabel: 'En Venta',
    featured: false,
    images: [
      'images/property_apartment_1786645866984.jpg',
      'images/property_house_1786645877371.jpg',
      'images/property_commercial_1786645910901.jpg',
    ],
    specs: [
      { ico: '🛏️', val: '2 Habitaciones', lbl: 'Dormitorios' },
      { ico: '🚿', val: '2 Baños', lbl: 'Baños completos' },
      { ico: '📐', val: '112 m²', lbl: 'Área total' },
      { ico: '🚗', val: '1 Puesto', lbl: 'Estacionamiento' },
      { ico: '🛗', val: 'Con Ascensor', lbl: 'Edificio' },
      { ico: '🌳', val: 'Áreas Verdes', lbl: 'Comunidad' },
    ],
    desc: 'Oportunidad de inversión en el Conjunto San Román. Apartamento espacioso en piso medio, excelente iluminación natural, balcón privado y vigilancia privada.',
    features: [
      'Edificio con ascensor operativo y planta eléctrica',
      'Balcón con vista despejada',
      'Tanque interno adicional con bomba',
      'Maletero privado en sótano',
      'Condominio organizado y solvente',
      'Documentación lista para traspaso inmediato',
    ],
    agent: {
      name: 'Gustavo Andrade',
      role: 'Fundador & Asesor Legal',
      img: 'images/agent_gustavo_1786645920239.jpg',
      phone: '+584126682909',
    },
  },
};

// ── Formatting Helpers ──────────────────────────────────────────────────
function formatPrice(amountUSD, period = '') {
  const curr = STATE.currency;
  const rate = STATE.rates[curr] || 1.0;
  const converted = amountUSD * rate;

  let formatted = '';
  if (curr === 'USD') {
    formatted = `$${converted.toLocaleString('en-US')}`;
  } else if (curr === 'EUR') {
    formatted = `€${Math.round(converted).toLocaleString('de-DE')}`;
  } else if (curr === 'VES') {
    formatted = `Bs. ${Math.round(converted).toLocaleString('es-VE')}`;
  }

  return `${formatted}${period ? `<span class="pperiod">${period}</span>` : ''}`;
}

function showToast(message, icon = '✨') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ── Render Property Cards ───────────────────────────────────────────────
function renderProperties() {
  const grid = document.getElementById('props-grid');
  const noResults = document.getElementById('no-results-box');
  const countText = document.getElementById('results-count-text');
  const resetBtn = document.getElementById('btn-reset-filters');
  if (!grid) return;

  const items = Object.values(PROPERTIES).filter((p) => {
    // Tab filter
    if (STATE.activeFilters.tab === 'sale' && p.status !== 'sale') return false;
    if (STATE.activeFilters.tab === 'rent' && p.status !== 'rent') return false;
    if (STATE.activeFilters.tab === 'featured' && !p.featured) return false;

    // Category filter
    if (STATE.activeFilters.category !== 'all' && p.category !== STATE.activeFilters.category) return false;

    // Type filter
    if (STATE.activeFilters.type && p.category !== STATE.activeFilters.type) return false;

    // Location filter
    if (STATE.activeFilters.location && !p.location.toLowerCase().includes(STATE.activeFilters.location.toLowerCase())) {
      return false;
    }

    // Keyword filter
    if (STATE.activeFilters.keyword) {
      const q = STATE.activeFilters.keyword.toLowerCase();
      const match =
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q));
      if (!match) return false;
    }

    // Price range filter
    if (STATE.activeFilters.priceRange) {
      if (STATE.activeFilters.priceRange === 'under-1k' && (p.status !== 'rent' || p.priceUSD > 1000)) return false;
      if (STATE.activeFilters.priceRange === 'under-60k' && p.priceUSD > 60000) return false;
      if (STATE.activeFilters.priceRange === '60k-150k' && (p.priceUSD < 60000 || p.priceUSD > 150000)) return false;
      if (STATE.activeFilters.priceRange === 'over-150k' && p.priceUSD <= 150000) return false;
    }

    return true;
  });

  // Sorting
  if (STATE.activeFilters.sort === 'price-asc') {
    items.sort((a, b) => a.priceUSD - b.priceUSD);
  } else if (STATE.activeFilters.sort === 'price-desc') {
    items.sort((a, b) => b.priceUSD - a.priceUSD);
  }

  // Update Status and Reset Button
  const hasActiveFilters =
    STATE.activeFilters.tab !== 'all' ||
    STATE.activeFilters.category !== 'all' ||
    STATE.activeFilters.keyword ||
    STATE.activeFilters.location ||
    STATE.activeFilters.type ||
    STATE.activeFilters.priceRange;

  if (resetBtn) resetBtn.style.display = hasActiveFilters ? 'inline-block' : 'none';
  if (countText) {
    countText.textContent = `Mostrando ${items.length} de ${Object.keys(PROPERTIES).length} propiedades`;
  }

  if (items.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }

  if (noResults) noResults.style.display = 'none';

  grid.innerHTML = items
    .map((p) => {
      const isFav = STATE.favorites.includes(p.id);
      const specPills = p.specs
        .slice(0, 3)
        .map((s) => `<span class="pspec-pill">${s.ico} ${s.val}</span>`)
        .join('');

      return `
      <article class="pcard" data-id="${p.id}" id="${p.id}" onclick="handleCardClick(event, '${p.id}')">
        <div class="pcard-img-w">
          <img src="${p.images[0]}" alt="${p.title}" class="pcard-img" loading="lazy" />
          <div class="pbadge-group">
            <span class="pbadge ${p.status}">${p.statusLabel}</span>
            ${p.featured ? '<span class="pbadge featured">Destacada</span>' : ''}
          </div>
          <button class="pfav ${isFav ? 'active' : ''}" data-id="${p.id}" aria-label="Guardar en favoritos" onclick="toggleFavorite(event, '${p.id}')">
            <svg viewBox="0 0 24 24" fill="${isFav ? '#FF385C' : 'none'}" stroke="${isFav ? '#FF385C' : 'currentColor'}" stroke-width="2" width="18" height="18">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>

        <div class="pcard-body">
          <div class="pcard-row1">
            <div>
              <h3 class="ptitle">${p.title}</h3>
              <p class="ploc">📍 ${p.location}</p>
            </div>
            <div class="pprice-box">
              <p class="pprice">${formatPrice(p.priceUSD, p.pricePeriod)}</p>
            </div>
          </div>

          <div class="pspecs">
            ${specPills}
          </div>

          <div class="pagent-row">
            <div class="pagent-info">
              <img src="${p.agent.img}" alt="${p.agent.name}" class="pagent-img" />
              <span class="pagent-name">${p.agent.name}</span>
            </div>
            <div class="pcard-actions">
              <button class="btn-card-details" onclick="openPropertyModal('${p.id}')">Ver Ficha</button>
            </div>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

// ── Favorites Management ────────────────────────────────────────────────
function toggleFavorite(e, propId) {
  if (e) e.stopPropagation();
  const index = STATE.favorites.indexOf(propId);
  const prop = PROPERTIES[propId];

  if (index > -1) {
    STATE.favorites.splice(index, 1);
    showToast(`Eliminado de tus favoritos: ${prop ? prop.title : ''}`, '💔');
  } else {
    STATE.favorites.push(propId);
    showToast(`¡Añadido a favoritos! ${prop ? prop.title : ''}`, '❤️');
  }

  localStorage.setItem('abite_favs', JSON.stringify(STATE.favorites));
  updateFavoritesUI();
  renderProperties();
}

function updateFavoritesUI() {
  const count = STATE.favorites.length;
  const badge = document.getElementById('fav-count-badge');
  const drawerCount = document.getElementById('drawer-fav-count');
  const summaryCount = document.getElementById('fav-summary-count');
  const drawerBody = document.getElementById('fav-drawer-body');

  if (badge) badge.textContent = count;
  if (drawerCount) drawerCount.textContent = count;
  if (summaryCount) summaryCount.textContent = count;

  if (!drawerBody) return;

  if (count === 0) {
    drawerBody.innerHTML = `
      <div style="text-align:center; padding: 40px 10px; color: var(--text-muted);">
        <span style="font-size: 2.5rem; display:block; margin-bottom:10px;">🤍</span>
        <p style="font-weight:700; margin-bottom:4px;">Aún no tienes favoritos</p>
        <p style="font-size:0.85rem;">Guarda inmuebles con el corazón para revisarlos luego o cotizarlos juntos.</p>
      </div>
    `;
    return;
  }

  drawerBody.innerHTML = STATE.favorites
    .map((id) => {
      const p = PROPERTIES[id];
      if (!p) return '';
      return `
      <div class="fav-item">
        <img src="${p.images[0]}" alt="${p.title}" class="fav-item-img" />
        <div class="fav-item-info">
          <h4 class="fav-item-title">${p.title}</h4>
          <p class="fav-item-price">${formatPrice(p.priceUSD, p.pricePeriod)}</p>
          <button class="fav-item-remove" onclick="toggleFavorite(event, '${p.id}')">Eliminar ✕</button>
        </div>
      </div>
    `;
    })
    .join('');
}

// ── Property Modal ──────────────────────────────────────────────────────
function openPropertyModal(propId) {
  const prop = PROPERTIES[propId];
  if (!prop) return;

  STATE.activeModalPropId = propId;
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  // Title, location, price
  document.getElementById('modal-title').textContent = prop.title;
  document.getElementById('modal-location-text').textContent = prop.fullLocation;
  document.getElementById('modal-price').innerHTML = formatPrice(prop.priceUSD, prop.pricePeriod);
  document.getElementById('modal-price-note').textContent = prop.priceNote;
  document.getElementById('modal-badge').textContent = prop.statusLabel;

  // Description & specs
  document.getElementById('modal-desc').textContent = prop.desc;

  const specsGrid = document.getElementById('modal-specs-grid');
  specsGrid.innerHTML = prop.specs
    .map(
      (s) => `
    <div class="mspec-item">
      <span class="mspec-ico">${s.ico}</span>
      <div>
        <p class="mspec-val">${s.val}</p>
        <p class="mspec-lbl">${s.lbl}</p>
      </div>
    </div>
  `
    )
    .join('');

  // Features
  const featuresContainer = document.getElementById('modal-features');
  featuresContainer.innerHTML = prop.features
    .map(
      (f) => `
    <div class="mfeat-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" width="16" height="16">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>${f}</span>
    </div>
  `
    )
    .join('');

  // Gallery
  const mainImg = document.getElementById('gallery-main-img');
  const thumbsContainer = document.getElementById('gallery-thumbs');
  const counter = document.getElementById('gallery-counter');

  mainImg.src = prop.images[0];
  mainImg.alt = prop.title;
  counter.textContent = `Foto 1 de ${prop.images.length}`;

  thumbsContainer.innerHTML = prop.images
    .map(
      (img, i) => `
    <img src="${img}" alt="Thumbnail ${i + 1}" class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="changeModalImage('${img}', ${i + 1}, ${prop.images.length}, this)" />
  `
    )
    .join('');

  // Map Link
  document.getElementById('modal-map-link').href = `https://maps.google.com/?q=${prop.mapQuery}`;

  // Sticky Agent Sidebar
  document.getElementById('mac-price').innerHTML = formatPrice(prop.priceUSD, prop.pricePeriod);
  document.getElementById('mac-agent-name').textContent = prop.agent.name;
  document.getElementById('mac-agent-role').textContent = prop.agent.role;
  document.getElementById('mac-agent-img').src = prop.agent.img;

  const waMsg = encodeURIComponent(
    `Hola ${prop.agent.name}, estoy interesado en la propiedad "${prop.title}" (${formatPrice(prop.priceUSD, prop.pricePeriod)}) ubicada en ${prop.location}. Deseo más información y coordinar una visita.`
  );
  document.getElementById('mac-wa-btn').href = `https://wa.me/${prop.agent.phone}?text=${waMsg}`;

  // Favorite button state
  const favBtn = document.getElementById('modal-fav-btn');
  const isFav = STATE.favorites.includes(propId);
  favBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="${isFav ? '#FF385C' : 'none'}" stroke="${isFav ? '#FF385C' : 'currentColor'}" stroke-width="2" width="16" height="16">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
    <span>${isFav ? 'Guardado' : 'Guardar'}</span>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function changeModalImage(src, index, total, thumbEl) {
  document.getElementById('gallery-main-img').src = src;
  document.getElementById('gallery-counter').textContent = `Foto ${index} de ${total}`;
  document.querySelectorAll('.gallery-thumb').forEach((t) => t.classList.remove('active'));
  if (thumbEl) thumbEl.classList.add('active');
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  STATE.activeModalPropId = null;
}

function handleCardClick(e, propId) {
  if (e.target.closest('.pfav') || e.target.closest('.btn-card-details')) return;
  openPropertyModal(propId);
}

// ── Mortgage & Financing Calculator ─────────────────────────────────────
function updateCalculator() {
  const priceSlider = document.getElementById('calc-price-slider');
  const downSlider = document.getElementById('calc-down-slider');
  const termSlider = document.getElementById('calc-term-slider');
  const rateSlider = document.getElementById('calc-rate-slider');

  if (!priceSlider) return;

  const price = parseFloat(priceSlider.value);
  const downPct = parseFloat(downSlider.value);
  const termYears = parseFloat(termSlider.value);
  const annualRate = parseFloat(rateSlider.value);

  const downPayment = price * (downPct / 100);
  const loanAmount = price - downPayment;

  // Monthly mortgage calculation formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1]
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = termYears * 12;
  let monthlyPayment = 0;

  if (monthlyRate > 0) {
    monthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);
  } else {
    monthlyPayment = loanAmount / totalMonths;
  }

  const totalPaid = monthlyPayment * totalMonths;
  const totalInterest = totalPaid - loanAmount;

  // Display badges & texts
  document.getElementById('calc-prop-val-display').textContent = formatPrice(price);
  document.getElementById('calc-down-val-display').textContent = `${downPct}% (${formatPrice(downPayment)})`;
  document.getElementById('calc-term-display').textContent = `${termYears} Años (${totalMonths} meses)`;
  document.getElementById('calc-rate-display').textContent = `${annualRate.toFixed(1)}% Anual`;

  document.getElementById('calc-monthly-result').innerHTML = `${formatPrice(Math.round(monthlyPayment))} <span style="font-size:1rem; font-weight:600; color:var(--text-muted);">/ mes</span>`;
  document.getElementById('calc-loan-amount').textContent = formatPrice(Math.round(loanAmount));
  document.getElementById('calc-down-amount').textContent = formatPrice(Math.round(downPayment));
  document.getElementById('calc-total-interest').textContent = formatPrice(Math.round(totalInterest));
}

// ── Reset Filters ───────────────────────────────────────────────────────
function resetAllFilters() {
  STATE.activeFilters = {
    tab: 'all',
    category: 'all',
    keyword: '',
    location: '',
    type: '',
    priceRange: '',
    sort: 'featured',
  };

  document.querySelectorAll('.stab').forEach((b) => b.classList.remove('active'));
  const tabTodo = document.getElementById('tab-todo');
  if (tabTodo) tabTodo.classList.add('active');

  document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
  const catAll = document.querySelector('.cat-btn[data-cat="all"]');
  if (catAll) catAll.classList.add('active');

  const kwInput = document.getElementById('search-keyword');
  if (kwInput) kwInput.value = '';

  const locSelect = document.getElementById('search-location');
  if (locSelect) locSelect.value = '';

  const typeSelect = document.getElementById('search-type');
  if (typeSelect) typeSelect.value = '';

  const priceSelect = document.getElementById('search-price');
  if (priceSelect) priceSelect.value = '';

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = 'featured';

  renderProperties();
  showToast('Filtros restablecidos', '🔄');
}

// ── Initialize App & Event Listeners ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // 1. Currency Switcher
  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.curr-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.currency = btn.dataset.curr;
      renderProperties();
      updateCalculator();
      updateFavoritesUI();
      if (STATE.activeModalPropId) openPropertyModal(STATE.activeModalPropId);
      showToast(`Moneda cambiada a ${STATE.currency}`, '💱');
    });
  });

  // 2. Navbar scroll effect & Scrollspy
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove('active'));
          const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
          if (a) a.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((s) => sectionObs.observe(s));

  // 3. Hero Search Tabs
  document.querySelectorAll('.stab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.stab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.activeFilters.tab = btn.dataset.tab;
      renderProperties();
    });
  });

  // Hero Search Inputs with live reactive filtering
  const searchBtn = document.getElementById('search-btn');
  const searchKw = document.getElementById('search-keyword');
  const searchLoc = document.getElementById('search-location');
  const searchType = document.getElementById('search-type');
  const searchPrice = document.getElementById('search-price');

  const executeSearch = () => {
    if (searchKw) STATE.activeFilters.keyword = searchKw.value.trim();
    if (searchLoc) STATE.activeFilters.location = searchLoc.value;
    if (searchType) STATE.activeFilters.type = searchType.value;
    if (searchPrice) STATE.activeFilters.priceRange = searchPrice.value;
    renderProperties();
  };

  if (searchBtn) searchBtn.addEventListener('click', executeSearch);
  if (searchKw) searchKw.addEventListener('input', executeSearch);
  if (searchLoc) searchLoc.addEventListener('change', executeSearch);
  if (searchType) searchType.addEventListener('change', executeSearch);
  if (searchPrice) searchPrice.addEventListener('change', executeSearch);

  // 4. Category Pills Bar
  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.activeFilters.category = btn.dataset.cat;
      renderProperties();
    });
  });

  // Sorting
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      STATE.activeFilters.sort = sortSelect.value;
      renderProperties();
    });
  }

  const resetBtn = document.getElementById('btn-reset-filters');
  if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);

  // 5. Favorites Drawer toggle
  const favDrawer = document.getElementById('fav-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const favToggle = document.getElementById('fav-drawer-toggle');
  const drawerClose = document.getElementById('drawer-close');

  const toggleDrawer = (open) => {
    if (favDrawer && drawerOverlay) {
      favDrawer.classList.toggle('active', open);
      drawerOverlay.classList.toggle('active', open);
    }
  };

  if (favToggle) favToggle.addEventListener('click', () => toggleDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => toggleDrawer(false));
  if (drawerOverlay) drawerOverlay.addEventListener('click', () => toggleDrawer(false));

  const clearFavsBtn = document.getElementById('btn-clear-favs');
  if (clearFavsBtn) {
    clearFavsBtn.addEventListener('click', () => {
      STATE.favorites = [];
      localStorage.setItem('abite_favs', JSON.stringify([]));
      updateFavoritesUI();
      renderProperties();
      showToast('Favoritos vaciados', '🗑️');
    });
  }

  // Favorite drawer WhatsApp bulk inquiry
  const favWaBtn = document.getElementById('fav-wa-inquiry');
  if (favWaBtn) {
    favWaBtn.addEventListener('click', () => {
      if (STATE.favorites.length === 0) {
        showToast('No tienes favoritos guardados aún', 'ℹ️');
        return;
      }
      const names = STATE.favorites.map((id) => PROPERTIES[id]?.title).filter(Boolean).join(', ');
      const msg = encodeURIComponent(
        `Hola ABITE, he guardado las siguientes propiedades en mi lista de favoritos y me gustaría recibir asesoría personalizada:\n- ${names}`
      );
      window.open(`https://wa.me/+584126682909?text=${msg}`, '_blank');
    });
  }

  // 6. Modal Close & Action Handlers
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.getElementById('modal-overlay');
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      toggleDrawer(false);
    }
  });

  // Modal Share Button
  const modalShareBtn = document.getElementById('modal-share-btn');
  if (modalShareBtn) {
    modalShareBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href);
        showToast('¡Enlace de propiedad copiado al portapapeles!', '📋');
      } else {
        showToast('Enlace listo para compartir', '🔗');
      }
    });
  }

  // Modal Favorite Button
  const modalFavBtn = document.getElementById('modal-fav-btn');
  if (modalFavBtn) {
    modalFavBtn.addEventListener('click', () => {
      if (STATE.activeModalPropId) {
        toggleFavorite(null, STATE.activeModalPropId);
        const isFav = STATE.favorites.includes(STATE.activeModalPropId);
        modalFavBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="${isFav ? '#FF385C' : 'none'}" stroke="${isFav ? '#FF385C' : 'currentColor'}" stroke-width="2" width="16" height="16">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span>${isFav ? 'Guardado' : 'Guardar'}</span>
        `;
      }
    });
  }

  // Modal Call/Schedule Visit
  const macCallBtn = document.getElementById('mac-call-btn');
  if (macCallBtn) {
    macCallBtn.addEventListener('click', () => {
      const prop = PROPERTIES[STATE.activeModalPropId];
      const title = prop ? prop.title : 'propiedad';
      const msg = encodeURIComponent(`Hola, deseo agendar una visita presencial para conocer "${title}".`);
      window.open(`https://wa.me/+584126682909?text=${msg}`, '_blank');
    });
  }

  // 7. Mortgage Calculator Sliders
  ['calc-price-slider', 'calc-down-slider', 'calc-term-slider', 'calc-rate-slider'].forEach((id) => {
    const slider = document.getElementById(id);
    if (slider) slider.addEventListener('input', updateCalculator);
  });

  // 8. Contact Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value;
      const phone = document.getElementById('cf-phone').value;
      const interest = document.getElementById('cf-interest').value;
      const msg = document.getElementById('cf-msg').value;

      const waText = encodeURIComponent(
        `*Nueva Solicitud Web ABITE*\n👤 Nombre: ${name}\n📱 Teléfono: ${phone}\n📌 Interés: ${interest}\n💬 Mensaje: ${msg}`
      );

      showToast('¡Gracias! Redirigiendo a WhatsApp para atención inmediata...', '🚀');
      setTimeout(() => {
        window.open(`https://wa.me/+584126682909?text=${waText}`, '_blank');
        contactForm.reset();
      }, 1200);
    });
  }

  // 9. Load More Button
  const loadMoreBtn = document.getElementById('load-more-btn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      window.open('https://abiteve.com/listings/', '_blank');
    });
  }

  // Initial Render Calls
  renderProperties();
  updateFavoritesUI();
  updateCalculator();
});
