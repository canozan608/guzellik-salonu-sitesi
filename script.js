let activeTableCategory = 'all';

// Hizmet veya uzman seçildiğinde randevu sayfasına parametreyle yönlendir
const quickSelectService = (serviceName) => {
    window.location.href = `randevu_formu.html?service=${encodeURIComponent(serviceName)}`;
};

const quickSelectExpert = (expertName) => {
    window.location.href = `randevu_formu.html?expert=${encodeURIComponent(expertName)}`;
};

// Sayfa yüklendiğinde URL parametrelerini doldur ve geçmiş tarih seçimini engelle
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);

    ['service', 'expert'].forEach(key => {
        const val = params.get(key);
        const el = document.getElementById(key);
        if (val && el) el.value = val;
    });

    const dateInput = document.getElementById('date');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }
});

// Fiyat Listesi: Arama ve kategori filtresini birlikte uygula
function applyTableFilters() {
    const searchText = (document.getElementById('searchInput')?.value || '').toUpperCase().trim();

    document.querySelectorAll('#priceTable tbody tr').forEach(tr => {
        const matchesCat = activeTableCategory === 'all' || tr.dataset.category === activeTableCategory;
        const matchesSearch = tr.innerText.toUpperCase().includes(searchText);
        tr.style.display = (matchesCat && matchesSearch) ? '' : 'none';
    });
}

function filterCategory(cat, event) {
    activeTableCategory = cat;
    document.querySelectorAll('.table-controls .filter-btn').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget.classList.add('active');
    applyTableFilters();
}

// Randevu Formu Gönderimi ve Onay Modalı
function handleFormSubmit(event) {
    event.preventDefault();

    const getVal = id => document.getElementById(id).value;
    const modalMsg = document.getElementById('modalMessage');

    modalMsg.innerHTML = `Dear <strong>${getVal('fullName')}</strong>,<br>Your appointment request for <strong>${getVal('service')}</strong> (${getVal('expert')}) on <strong>${getVal('date')}</strong> at <strong>${getVal('time')}</strong> has been received. A confirmation message will be sent to your phone shortly.`;

    document.getElementById('modalOverlay').style.display = 'flex';
    event.target.reset();
}

const closeModal = () => {
    document.getElementById('modalOverlay').style.display = 'none';
};