let activeTableCategory = 'all';
let isSyncingSelection = false;

const STORAGE_KEYS = {
    profileExpert: 'canSalon_profileExpert',
    bookingService: 'canSalon_bookingService',
    bookingExpert: 'canSalon_bookingExpert',
    bookedAppointments: 'canSalon_bookedAppointments'
};

// Hizmet verileri
const SERVICES = [
    {
        id: 'haircut-coloring',
        name: 'Haircut & Coloring',
        category: 'Hair Design',
        badgeClass: 'sac',
        duration: '90 Mins',
        price: '1500 TL',
        image: 'Images/sackesimi.jpg',
        description: 'Modern cuts tailored to your facial anatomy, Ombre, Sombre, Balayage, and personalized organic coloring.',
        showOnHome: true
    },
    {
        id: 'womens-haircut',
        name: "Women's Haircut & Blow-Dry",
        category: 'Hair Design',
        badgeClass: 'sac',
        duration: '45 Mins',
        price: '1500 TL',
        showOnHome: false
    },
    {
        id: 'ombre-highlights',
        name: 'Ombre / Sombre / Highlights',
        category: 'Hair Design',
        badgeClass: 'sac',
        duration: '120 Mins',
        price: '2500 TL',
        showOnHome: false
    },
    {
        id: 'keratin-care',
        name: 'Brazilian Blowout / Keratin Care',
        category: 'Hair Design',
        badgeClass: 'sac',
        duration: '90 Mins',
        price: '1800 TL',
        showOnHome: false
    },
    {
        id: 'hair-botox',
        name: 'Hair Botox & Deep Repair',
        category: 'Hair Design',
        badgeClass: 'sac',
        duration: '75 Mins',
        price: '1600 TL',
        image: 'Images/kart_9.jpeg',
        description: 'Intensive vitamin and keratin infusion that reconstructs damaged and chemically treated hair strands.',
        showOnHome: true
    },
    {
        id: 'hydrafacial',
        name: 'Hydrafacial Skin Care',
        category: 'Skin Care',
        badgeClass: 'cilt',
        duration: '60 Mins',
        price: '4500 TL',
        image: 'Images/kart_2.jpeg',
        description: 'Deep medical pore cleansing, hyaluronic acid infusion, and cell-renewing anti-aging therapy.',
        showOnHome: true
    },
    {
        id: 'medical-skin',
        name: 'Medical Skin Care',
        category: 'Skin Care',
        badgeClass: 'cilt',
        duration: '60 Mins',
        price: '4000 TL',
        showOnHome: false
    },
    {
        id: 'bridal-makeup',
        name: 'Porcelain & Bridal Makeup',
        category: 'Makeup',
        badgeClass: 'makyaj',
        duration: '75 Mins',
        price: '2500 TL',
        image: 'Images/gelinmakyaji.jpg',
        description: 'Long-lasting, water-resistant professional porcelain makeup application for your special occasions.',
        showOnHome: true
    },
    {
        id: 'gel-nails',
        name: 'Gel Nails & Permanent Polish',
        category: 'Nail Art',
        badgeClass: 'tirnak',
        duration: '60 Mins',
        price: '750 TL',
        image: 'Images/kart_4.jpeg',
        description: 'Medical manicure, gel and acrylic nail extensions, custom nail art, and long-lasting permanent polish.',
        showOnHome: true
    },
    {
        id: 'lash-brow',
        name: 'Lash Lifting & Brow Lamination',
        category: 'Eyes & Brows',
        badgeClass: 'makyaj',
        duration: '50 Mins',
        price: '850 TL',
        image: 'Images/Kart_5.jpeg',
        description: 'Keratin-enriched lifting and brow shaping that adds natural curl, lift, and volume to your lashes.',
        showOnHome: true
    },
    {
        id: 'silk-lashes',
        name: 'Silk Eyelash Extensions',
        category: 'Eyes & Brows',
        badgeClass: 'makyaj',
        duration: '90 Mins',
        price: '1100 TL',
        image: 'Images/kart_6.jpg',
        description: 'Weightless natural or high-volume silk eyelashes in lengths custom-selected for your eye shape.',
        showOnHome: true
    },
    {
        id: 'body-massage',
        name: 'Lymphatic Drainage & Spa Body Massage',
        category: 'Body Care',
        badgeClass: 'cilt',
        duration: '60 Mins',
        price: '3500 TL',
        image: 'Images/kart_7.jpeg',
        description: 'Detoxifying lymphatic drainage therapy and firming body massage with soothing aromatherapy oils.',
        showOnHome: true
    },
    {
        id: 'laser-hair-removal',
        name: 'Ice-Tip Laser Hair Removal',
        category: 'Hair Removal',
        badgeClass: 'tirnak',
        duration: '45 Mins',
        price: '9000 TL',
        image: 'Images/kart_8.jpeg',
        description: 'Painless, permanent laser hair removal session featuring state-of-the-art cooling tip technology.',
        showOnHome: true
    }
];

// Uzman profilleri
const SPECIALISTS = [
    {
        id: 'can-cin',
        name: 'Can Muhammet Ali Cin',
        formValue: 'Can Muhammet Ali Cin (Lead Color Specialist)',
        badge: 'Hair Design Specialist',
        role: 'Founder & Hair Design Specialist',
        avatar: 'Images/uzmanprofili.jpeg',
        rating: '4.9 / 5.0 (142 Reviews)',
        offDays: [0],
        offDayLabel: 'Sunday',
        bio: 'With 12 years of experience in professional hairstyling and hair design, Can Muhammet Ali Cin specializes in advanced coloring techniques, keratin therapies, and modern cuts tailored to facial anatomy.',
        summary: 'Handles all hair design sessions including anatomical haircuts, balayage/ombre coloring, keratin smoothing, and deep hair repair treatments.',
        services: [
            'Haircut & Coloring',
            "Women's Haircut & Blow-Dry",
            'Ombre / Sombre / Highlights',
            'Brazilian Blowout / Keratin Care',
            'Hair Botox & Deep Repair'
        ],
        serviceLabels: [
            'Haircut & Coloring (1500 TL)',
            "Women's Haircut & Blow-Dry (1500 TL)",
            'Ombre / Sombre / Highlights (2500 TL)',
            'Brazilian Blowout / Keratin Care (1800 TL)',
            'Hair Botox & Deep Repair (1600 TL)'
        ]
    },
    {
        id: 'ata-goksal',
        name: 'Ata Göksal',
        formValue: 'Ata Göksal (Skin Care Specialist)',
        badge: 'Skin Care Specialist',
        role: 'Skin Care & Aesthetic Specialist',
        avatar: 'Images/ata.jpg',
        rating: '4.8 / 5.0 (118 Reviews)',
        offDays: [0],
        offDayLabel: 'Sunday',
        bio: 'Ata Göksal focuses on clinical facial therapies, body massage protocols, and modern laser hair removal applications tailored to individual skin sensitivity.',
        summary: 'Covers Hydrafacial and medical facial care, lymphatic/spa body massage, and cooling-tip laser hair removal sessions.',
        services: [
            'Hydrafacial Skin Care',
            'Medical Skin Care',
            'Lymphatic Drainage & Spa Body Massage',
            'Ice-Tip Laser Hair Removal'
        ],
        serviceLabels: [
            'Hydrafacial Skin Care (4500 TL)',
            'Medical Skin Care (4000 TL)',
            'Lymphatic Drainage & Spa Body Massage (3500 TL)',
            'Ice-Tip Laser Hair Removal (9000 TL)'
        ]
    },
    {
        id: 'furkan-ertekin',
        name: 'Furkan Ertekin',
        formValue: 'Furkan Ertekin (Makeup Artist)',
        badge: 'Makeup Artist',
        role: 'Makeup & Lash/Brow Specialist',
        avatar: 'Images/furki.jpg',
        rating: '4.9 / 5.0 (96 Reviews)',
        offDays: [0],
        offDayLabel: 'Sunday',
        bio: 'Furkan Ertekin creates long-lasting bridal and event makeup looks alongside lash lifting, brow lamination, and custom silk eyelash extensions.',
        summary: 'Provides porcelain/bridal makeup applications, lash lift and brow lamination, and silk eyelash extension services.',
        services: [
            'Porcelain & Bridal Makeup',
            'Lash Lifting & Brow Lamination',
            'Silk Eyelash Extensions'
        ],
        serviceLabels: [
            'Porcelain & Bridal Makeup (2500 TL)',
            'Lash Lifting & Brow Lamination (850 TL)',
            'Silk Eyelash Extensions (1100 TL)'
        ]
    },
    {
        id: 'numan-can',
        name: 'Numan Ozan Can',
        formValue: 'Numan Ozan Can (Bridal Hair Master)',
        badge: 'Nail Design Master',
        role: 'Nail Art & Manicure Specialist',
        avatar: 'Images/ben.jpg',
        rating: '4.9 / 5.0 (84 Reviews)',
        offDays: [0],
        offDayLabel: 'Sunday',
        bio: 'Numan Ozan Can specializes in hygienic nail care, gel extensions, and durable permanent polish applications with careful attention to detail.',
        summary: 'Handles gel nail extensions, nail art, and permanent polish treatments in a clean, detail-focused session.',
        services: [
            'Gel Nails & Permanent Polish'
        ],
        serviceLabels: [
            'Gel Nails & Permanent Polish (750 TL)'
        ]
    }
];

const CATEGORIES = [
    'Hair Design',
    'Skin Care',
    'Makeup',
    'Nail Art',
    'Eyes & Brows',
    'Body Care',
    'Hair Removal'
];

const TIME_SLOTS = [
    '09:30',
    '11:00',
    '13:30',
    '15:00',
    '16:30',
    '18:00'
];

// Ortak SVG ikonlari
const ICONS = {
    spa: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.5 3.6 4 6.5 4 9a4 4 0 0 1-8 0c0-2.5 1.5-5.4 4-9zm-6.5 9.5C3.2 12.2 2 13.8 2 15.8 2 18.7 4.7 21 8 21c1.7 0 3.2-.6 4.2-1.6-2.4-.7-4.7-2.6-6.7-7.9zm13 0c-2 5.3-4.3 7.2-6.7 7.9 1 1 2.5 1.6 4.2 1.6 3.3 0 6-2.3 6-5.2 0-2-1.2-3.6-3.5-4.3z"/></svg>',
    userTie: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"/></svg>',
    receipt: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2zm3 5v2h6V7H9zm0 4v2h6v-2H9zm0 4v2h4v-2H9z"/></svg>',
    calendarCheck: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm12 8H5v10h14V10zm-2.3 2.8 1.4 1.4-4.6 4.6-2.4-2.4 1.4-1.4 1 1 3.2-3.2z"/></svg>',
    clock: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    arrowRight: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    award: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 1 0 4.9 12l2.1 8-5-2.5L7 22l2.1-8A7 7 0 0 0 12 2zm0 3a4 4 0 1 1-4 4 4 4 0 0 1 4-4z"/></svg>',
    star: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z"/></svg>',
    check: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m5 13 4 4L19 7"/></svg>',
    calendar: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 9h18"/></svg>',
    calendarOff: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 9h18M10 13l4 4m0-4-4 4"/></svg>',
    location: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></svg>',
    phone: '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.2 1l-2.3 2.2z"/></svg>'
};

const escapeJs = (str) => String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

// Kayitli randevulari oku / kaydet
function getBookedAppointments() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.bookedAppointments);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveBookedAppointment(entry) {
    if (!entry.expert || !entry.date || !entry.time) {
        return false;
    }

    const current = getBookedAppointments();
    const exists = current.some(
        item => item.expert === entry.expert && item.date === entry.date && item.time === entry.time
    );

    if (exists) {
        return false;
    }

    current.push(entry);
    localStorage.setItem(STORAGE_KEYS.bookedAppointments, JSON.stringify(current));
    return true;
}

// Hizmeti veren uzmani bul
function findSpecialistByService(serviceName) {
    return SPECIALISTS.find(exp => exp.services.includes(serviceName));
}

// Hizmet seçimine göre gerçek uzmanı belirle.
// "No Preference" seçilmişse hizmeti veren uzmanı bul.
function getEffectiveExpert(expertValue, serviceValue = '') {
    if (expertValue && expertValue !== 'No Preference') {
        return expertValue;
    }

    const matchedSpecialist = findSpecialistByService(serviceValue);
    return matchedSpecialist ? matchedSpecialist.formValue : expertValue;
}

// Hizmetler sayfasindan uzman profiline yonlendir
const viewSpecialistForService = (serviceName) => {
    const matchedSpecialist = findSpecialistByService(serviceName);
    localStorage.setItem(STORAGE_KEYS.bookingService, serviceName);

    if (matchedSpecialist) {
        localStorage.setItem(STORAGE_KEYS.profileExpert, matchedSpecialist.formValue);
        localStorage.setItem(STORAGE_KEYS.bookingExpert, matchedSpecialist.formValue);
    } else {
        localStorage.removeItem(STORAGE_KEYS.profileExpert);
        localStorage.removeItem(STORAGE_KEYS.bookingExpert);
    }

    window.location.href = `uzman_profili.html?service=${encodeURIComponent(serviceName)}`;
};

// Fiyat tablosundan veya direkt hizmetten randevu formuna yonlendir
const quickSelectService = (serviceName) => {
    const matchedSpecialist = findSpecialistByService(serviceName);
    localStorage.setItem(STORAGE_KEYS.bookingService, serviceName);

    if (matchedSpecialist) {
        localStorage.setItem(STORAGE_KEYS.bookingExpert, matchedSpecialist.formValue);
    } else {
        localStorage.removeItem(STORAGE_KEYS.bookingExpert);
    }

    window.location.href = `randevu_formu.html?service=${encodeURIComponent(serviceName)}`;
};

// Uzman profilinden randevu formuna yonlendir
const quickSelectExpert = (expertName, serviceFromContext = '') => {
    const specialist = SPECIALISTS.find(exp => exp.formValue === expertName || exp.name === expertName);
    const savedService = serviceFromContext || localStorage.getItem(STORAGE_KEYS.bookingService) || '';

    if (specialist) {
        localStorage.setItem(STORAGE_KEYS.bookingExpert, specialist.formValue);

        const chosenService = specialist.services.includes(savedService)
            ? savedService
            : (specialist.services[0] || '');

        if (chosenService) {
            localStorage.setItem(STORAGE_KEYS.bookingService, chosenService);
        }

        window.location.href = `randevu_formu.html?expert=${encodeURIComponent(specialist.formValue)}&service=${encodeURIComponent(chosenService)}`;
        return;
    }

    localStorage.setItem(STORAGE_KEYS.bookingExpert, expertName);
    window.location.href = `randevu_formu.html?expert=${encodeURIComponent(expertName)}`;
};

// Ortak Navbar ve Footer render fonksiyonlari
function renderLayout(activePage) {
    const header = document.getElementById('site-header');

    if (header) {
        header.innerHTML = `
            <a href="index.html" class="logo">
                <img src="Images/logo.jpg" alt="CAN Beauty Center Logo" class="logo-img">
                <span class="logo-text"><span>Beauty Center & Hair Saloon</span></span>
            </a>
            <nav class="nav-menu">
                <a href="index.html" class="nav-link ${activePage === 'services' ? 'active' : ''}">${ICONS.spa} Services</a>
                <a href="uzman_profili.html" class="nav-link ${activePage === 'specialists' ? 'active' : ''}">${ICONS.userTie} Specialists</a>
                <a href="fiyat_listesi.html" class="nav-link ${activePage === 'prices' ? 'active' : ''}">${ICONS.receipt} Price List</a>
                <a href="randevu_formu.html" class="nav-link btn-nav-cta ${activePage === 'booking' ? 'active' : ''}">${ICONS.calendarCheck} Book Now</a>
            </nav>
        `;
    }

    const footer = document.getElementById('site-footer');

    if (footer) {
        footer.innerHTML = `
            <div class="footer-content">
                <div class="footer-col">
                    <h4>CAN Beauty Center & Hair Salon</h4>
                    <p>Enhancing your natural beauty with modern techniques, certified specialists, and a hygienic salon atmosphere.</p>
                </div>
                <div class="footer-col">
                    <h4>Opening Hours</h4>
                    <p>Monday - Friday: 09:00 - 19:00</p>
                    <p>Saturday: 10:00 - 17:00 (Closed on Sundays)</p>
                </div>
                <div class="footer-col">
                    <h4>Contact Us</h4>
                    <p>${ICONS.location} Cukurova/Adana,Türkiye</p>
                    <p>${ICONS.phone} +90 (322) 000 01 01</p>
                </div>
            </div>
        `;
    }
}

// Ana sayfa hizmet kartlarini render et
function renderServiceCards() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    grid.innerHTML = SERVICES.filter(s => s.showOnHome).map((s, idx) => {
        const safeName = escapeJs(s.name);

        return `
        <div class="card">
            <div class="card-img-wrapper">
                <img src="${s.image}" alt="${s.name}">
                <span class="card-category">${s.category}</span>
            </div>
            <div class="card-body">
                <h3>${s.name}</h3>
                <p>${s.description}</p>
                <div class="card-details">
                    <span>${ICONS.clock} ${s.duration}</span>
                    <span class="price">${s.price}</span>
                </div>
                <button class="card-btn" onclick="viewSpecialistForService('${safeName}')">View Specialist ${ICONS.arrowRight}</button>
            </div>
        </div>
    `;
    }).join('');
}

// Fiyat listesi filtre butonlari ve tablo satirlarini render et
function renderPricePage() {
    const filterBox = document.getElementById('categoryFilters');

    if (filterBox) {
        const labelMap = { 'Hair Design': 'Hair', 'Skin Care': 'Skin' };

        filterBox.innerHTML = [
            `<button class="filter-btn active" onclick="filterCategory('all', event)">All</button>`,
            ...CATEGORIES.map(cat => `<button class="filter-btn" onclick="filterCategory('${cat}', event)">${labelMap[cat] || cat}</button>`)
        ].join('');
    }

    const tbody = document.getElementById('priceTableBody');

    if (tbody) {
        tbody.innerHTML = SERVICES.map(s => {
            const displayPrice = s.price;
            const escapedName = escapeJs(s.name);

            return `
                <tr data-category="${s.category}">
                    <td><span class="cat-badge ${s.badgeClass}">${s.category}</span></td>
                    <td class="service-name">${s.name}</td>
                    <td>${s.duration}</td>
                    <td class="price-val">${displayPrice}</td>
                    <td><button class="tbl-btn" onclick="quickSelectService('${escapedName}')">Select</button></td>
                </tr>
            `;
        }).join('');
    }
}

// Uzman profillerini render et
function renderSpecialists(incomingService = '', incomingExpert = '') {
    const list = document.getElementById('expertsList');
    if (!list) return;

    const stars = Array(5).fill(ICONS.star).join('');
    let orderedExperts = [...SPECIALISTS];

    const priorityExpert = SPECIALISTS.find(
        exp => exp.formValue === incomingExpert || exp.services.includes(incomingService)
    );

    if (priorityExpert) {
        orderedExperts = [
            priorityExpert,
            ...SPECIALISTS.filter(exp => exp.id !== priorityExpert.id)
        ];
    }

    list.innerHTML = orderedExperts.map((exp, idx) => {
        const activeServiceForExpert =
            incomingService && exp.services.includes(incomingService)
                ? incomingService
                : (exp.services[0] || '');

        const safeExpert = escapeJs(exp.formValue);
        const safeService = escapeJs(activeServiceForExpert);

        const highlightNote = incomingService && exp.services.includes(incomingService)
            ? `<p class="bio-text" style="margin-top: 8px; color: var(--primary-dark);"><strong>Selected Service from List:</strong> ${incomingService}</p>`
            : '';

        return `
        <div class="profile-container" id="specialist-${exp.id}">
            <div class="profile-left">
                <img src="${exp.avatar}" alt="${exp.name}" class="profile-avatar">
                <div class="profile-badge">${ICONS.award} ${exp.badge}</div>
                <div class="rating-box">
                    <div class="stars">${stars}</div>
                    <span class="rating-text">${exp.rating}</span>
                </div>
            </div>
            <div class="profile-right">
                <h2>${exp.name}</h2>
                <p class="role-title">${exp.role}</p>
                <div class="divider"></div>
                <h3>About & Experience</h3>
                <p class="bio-text">${exp.bio}</p>
                <h3>Assigned Services</h3>
                <div class="skills-list">
                    ${exp.serviceLabels.map(srv => `<span class="skill-chip">${ICONS.check} ${srv}</span>`).join('')}
                </div>
                ${highlightNote}
                <p class="bio-text" style="margin-top: 10px;">
                    <strong>Summary:</strong> ${exp.summary}
                </p>
                <h3>Working Schedule</h3>
                <div class="schedule-box">
                    <div class="schedule-item">
                        <span>${ICONS.calendar} Monday - Friday</span>
                        <strong>09:00 - 19:00</strong>
                    </div>
                    <div class="schedule-item">
                        <span>${ICONS.calendar} Saturday</span>
                        <strong>10:00 - 17:00</strong>
                    </div>
                    <div class="schedule-item off">
                        <span>${ICONS.calendarOff} ${exp.offDayLabel}</span>
                        <strong>Closed / Off</strong>
                    </div>
                </div>
                <div style="margin-top: 20px;">
                    <button class="card-btn" onclick="quickSelectExpert('${safeExpert}', '${safeService}')">
                        Book Appointment ${ICONS.arrowRight}
                    </button>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

// Secili uzmana gore hizmet listesini doldur
function populateServiceOptions(allowedServices = null, selectedService = '') {
    const serviceSelect = document.getElementById('service');
    if (!serviceSelect) return;

    const list = allowedServices
        ? SERVICES.filter(s => allowedServices.includes(s.name))
        : SERVICES;

    serviceSelect.innerHTML = `<option value="">Please Select a Service...</option>` +
        list.map(s => `<option value="${s.name}">${s.name} (${s.price})</option>`).join('');

    if (selectedService && list.some(s => s.name === selectedService)) {
        serviceSelect.value = selectedService;
    } else if (allowedServices && list.length > 0) {
        serviceSelect.value = list[0].name;
    }
}

// Dolu randevu saatini kontrol et
function isSlotBooked(expertValue, dateStr, timeStr, serviceValue = '') {
    if (!dateStr || !timeStr) return false;

    const effectiveExpert = getEffectiveExpert(expertValue, serviceValue);
    const appointments = getBookedAppointments();

    return appointments.some(appointment =>
        appointment.expert === effectiveExpert &&
        appointment.date === dateStr &&
        appointment.time === timeStr
    );
}

// Secili uzmana ve tarihe gore dolu saatleri goster
function refreshTimeSlots() {
    const timeSelect = document.getElementById('time');
    const expertSelect = document.getElementById('expert');
    const serviceSelect = document.getElementById('service');
    const dateInput = document.getElementById('date');
    const warningEl = document.getElementById('dateWarning');

    if (!timeSelect) return;

    const previousTime = timeSelect.value;
    const expertVal = expertSelect?.value || '';
    const serviceVal = serviceSelect?.value || '';
    const dateVal = dateInput?.value || '';

    timeSelect.innerHTML = `<option value="">Choose a Time Slot...</option>` +
        TIME_SLOTS.map(t => {
            const booked = isSlotBooked(expertVal, dateVal, t, serviceVal);

            return `<option value="${t}" ${booked ? 'disabled' : ''}>${t}${booked ? ' (Booked)' : ''}</option>`;
        }).join('');

    if (previousTime && !isSlotBooked(expertVal, dateVal, previousTime, serviceVal)) {
        timeSelect.value = previousTime;
    } else if (previousTime && isSlotBooked(expertVal, dateVal, previousTime, serviceVal)) {
        timeSelect.value = '';

        if (warningEl) {
            warningEl.textContent = `This time slot (${previousTime}) is already booked for the selected specialist on ${dateVal}.`;
        }
    }
}

// Randevu formu select alanlarini doldur ve baglantilari kur
function populateBookingForm() {
    const serviceSelect = document.getElementById('service');
    const expertSelect = document.getElementById('expert');
    const timeSelect = document.getElementById('time');

    if (expertSelect) {
        expertSelect.innerHTML =
            `<option value="No Preference">No Preference (First Available Specialist)</option>` +
            SPECIALISTS.map(exp => `<option value="${exp.formValue}">${exp.formValue}</option>`).join('');
    }

    populateServiceOptions(null, '');
    refreshTimeSlots();

    // Uzman secildiginde verdigi hizmetleri filtrele
    if (expertSelect && serviceSelect) {
        expertSelect.addEventListener('change', () => {
            if (isSyncingSelection) return;

            isSyncingSelection = true;

            localStorage.setItem(STORAGE_KEYS.bookingExpert, expertSelect.value);

            const chosenExpert = SPECIALISTS.find(exp => exp.formValue === expertSelect.value);

            if (chosenExpert) {
                populateServiceOptions(chosenExpert.services, serviceSelect.value);
                localStorage.setItem(STORAGE_KEYS.bookingService, serviceSelect.value);
            } else {
                populateServiceOptions(null, serviceSelect.value);
            }

            validateSelectedDate();
            refreshTimeSlots();

            isSyncingSelection = false;
        });

        // Hizmet secildiginde ilgili uzmani otomatik belirle
        serviceSelect.addEventListener('change', () => {
            if (isSyncingSelection) return;

            isSyncingSelection = true;

            localStorage.setItem(STORAGE_KEYS.bookingService, serviceSelect.value);

            const matchedSpecialist = findSpecialistByService(serviceSelect.value);

            if (matchedSpecialist) {
                expertSelect.value = matchedSpecialist.formValue;
                localStorage.setItem(STORAGE_KEYS.bookingExpert, matchedSpecialist.formValue);

                populateServiceOptions(matchedSpecialist.services, serviceSelect.value);
            }

            validateSelectedDate();
            refreshTimeSlots();

            isSyncingSelection = false;
        });
    }

    // Saat secimi kontrolu
    if (timeSelect) {
        timeSelect.addEventListener('change', () => {
            const warningEl = document.getElementById('dateWarning');
            const expertVal = expertSelect?.value || '';
            const serviceVal = serviceSelect?.value || '';
            const dateVal = document.getElementById('date')?.value || '';

            if (isSlotBooked(expertVal, dateVal, timeSelect.value, serviceVal)) {
                timeSelect.value = '';

                if (warningEl) {
                    warningEl.textContent =
                        'Selected specialist already has an appointment at this date and time.';
                }
            } else if (warningEl && validateSelectedDate()) {
                warningEl.textContent = '';
            }
        });
    }
}

// Secilen tarihin pazar gunu veya uzman tatil gunu olup olmadigini kontrol et
function isDateBlocked(dateStr, expertValue) {
    if (!dateStr) return { blocked: false, reason: '' };

    const [y, m, d] = dateStr.split('-').map(Number);
    const dayOfWeek = new Date(y, m - 1, d).getDay();

    if (dayOfWeek === 0) {
        return {
            blocked: true,
            reason: 'The salon is closed on Sundays. Please choose another day.'
        };
    }

    const specialist = SPECIALISTS.find(exp => exp.formValue === expertValue);

    if (
        specialist &&
        Array.isArray(specialist.offDays) &&
        specialist.offDays.includes(dayOfWeek)
    ) {
        return {
            blocked: true,
            reason: `${specialist.name} is off on ${specialist.offDayLabel}s. Please select another working day.`
        };
    }

    return { blocked: false, reason: '' };
}

// Secilen tarihi kontrol et
function validateSelectedDate() {
    const dateInput = document.getElementById('date');
    const expertSelect = document.getElementById('expert');
    const warningEl = document.getElementById('dateWarning');

    if (!dateInput) return true;

    const check = isDateBlocked(dateInput.value, expertSelect?.value || '');

    if (check.blocked) {
        dateInput.value = '';

        if (warningEl) {
            warningEl.textContent = check.reason;
        }

        refreshTimeSlots();
        return false;
    }

    if (warningEl) {
        warningEl.textContent = '';
    }

    refreshTimeSlots();
    return true;
}

// Sayfa yuklendiginde URL ve localStorage senkronizasyonu
document.addEventListener('DOMContentLoaded', () => {
    const activePage = document.body.dataset.page || '';
    const urlParams = new URLSearchParams(window.location.search);

    const paramService = urlParams.get('service') || '';
    const paramExpert = urlParams.get('expert') || '';

    const storedProfileExpert =
        localStorage.getItem(STORAGE_KEYS.profileExpert) || '';

    const storedBookingService =
        localStorage.getItem(STORAGE_KEYS.bookingService) || '';

    const storedBookingExpert =
        localStorage.getItem(STORAGE_KEYS.bookingExpert) || '';

    if (paramService) {
        localStorage.setItem(STORAGE_KEYS.bookingService, paramService);
    }

    if (paramExpert) {
        localStorage.setItem(STORAGE_KEYS.bookingExpert, paramExpert);
        localStorage.setItem(STORAGE_KEYS.profileExpert, paramExpert);
    }

    renderLayout(activePage);
    renderServiceCards();
    renderPricePage();

    renderSpecialists(
        activePage === 'specialists' ? (paramService || storedBookingService) : '',
        activePage === 'specialists' ? (paramExpert || storedProfileExpert) : ''
    );

    populateBookingForm();

    const serviceEl = document.getElementById('service');
    const expertEl = document.getElementById('expert');

    const targetService = paramService || storedBookingService;
    const targetExpert = paramExpert || storedBookingExpert;

    if (serviceEl && expertEl && (targetService || targetExpert)) {
        isSyncingSelection = true;

        if (targetExpert && SPECIALISTS.some(exp => exp.formValue === targetExpert)) {
            expertEl.value = targetExpert;

            const chosenExpert = SPECIALISTS.find(exp => exp.formValue === targetExpert);

            populateServiceOptions(chosenExpert.services, targetService);
        } else if (targetService) {
            const matchedSpecialist = findSpecialistByService(targetService);

            if (matchedSpecialist) {
                expertEl.value = matchedSpecialist.formValue;
                populateServiceOptions(matchedSpecialist.services, targetService);
            } else if (
                Array.from(serviceEl.options).some(opt => opt.value === targetService)
            ) {
                serviceEl.value = targetService;
            }
        }

        isSyncingSelection = false;
        refreshTimeSlots();
    }

    // Gecmis tarihleri engelle
    const dateInput = document.getElementById('date');

    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');

        dateInput.min = `${year}-${month}-${day}`;

        dateInput.addEventListener('change', validateSelectedDate);
    }
});

// Fiyat listesinde arama ve kategori filtresini birlikte uygula
function applyTableFilters() {
    const searchText = (
        document.getElementById('searchInput')?.value || ''
    ).toUpperCase().trim();

    document.querySelectorAll('#priceTable tbody tr').forEach(tr => {
        const matchesCategory =
            activeTableCategory === 'all' ||
            tr.dataset.category === activeTableCategory;

        const matchesSearch =
            tr.innerText.toUpperCase().includes(searchText);

        tr.style.display =
            (matchesCategory && matchesSearch) ? '' : 'none';
    });
}

// Kategori filtresi
function filterCategory(cat, event) {
    activeTableCategory = cat;

    document.querySelectorAll('.table-controls .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    event?.currentTarget.classList.add('active');

    applyTableFilters();
}

// Randevu formu gonderme
function handleFormSubmit(event) {
    event.preventDefault();

    if (!validateSelectedDate()) {
        document.getElementById('date')?.focus();
        return;
    }

    const getVal = id => document.getElementById(id).value;

    const expertVal = getVal('expert');
    const dateVal = getVal('date');
    const timeVal = getVal('time');
    const serviceVal = getVal('service');

    const warningEl = document.getElementById('dateWarning');

    // No Preference secilse bile hizmetin gercek uzmanini bul
    const effectiveExpert = getEffectiveExpert(expertVal, serviceVal);

    // Ayni uzman, tarih ve saat icin ikinci randevuyu engelle
    if (isSlotBooked(effectiveExpert, dateVal, timeVal, serviceVal)) {
        if (warningEl) {
            warningEl.textContent =
                `${effectiveExpert} already has an appointment on ${dateVal} at ${timeVal}. Please choose another time.`;
        }

        refreshTimeSlots();
        document.getElementById('time')?.focus();
        return;
    }

    const saved = saveBookedAppointment({
        expert: effectiveExpert,
        date: dateVal,
        time: timeVal,
        service: serviceVal
    });

    // Kaydetme sirasinda tekrar kontrol yapildigi icin
    // kayit basarisizsa kullaniciya basari mesaji gosterme
    if (!saved) {
        if (warningEl) {
            warningEl.textContent =
                'This appointment time has just been booked. Please choose another time.';
        }

        refreshTimeSlots();
        document.getElementById('time')?.focus();
        return;
    }

    const modalMsg = document.getElementById('modalMessage');

    modalMsg.innerHTML = `
        Dear <strong>${getVal('fullName')}</strong>,
        <br>
        Your appointment request for
        <strong>${serviceVal}</strong>
        (${effectiveExpert}) on
        <strong>${dateVal}</strong> at
        <strong>${timeVal}</strong>
        has been received.
        A confirmation message will be sent to your phone shortly.
    `;

    document.getElementById('modalOverlay').style.display = 'flex';

    event.target.reset();

    localStorage.removeItem(STORAGE_KEYS.bookingService);
    localStorage.removeItem(STORAGE_KEYS.bookingExpert);

    populateServiceOptions(null, '');
    refreshTimeSlots();
}

// Modal penceresini kapat
const closeModal = () => {
    document.getElementById('modalOverlay').style.display = 'none';
};