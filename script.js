let activeTableCategory = 'all';

// Redirect to appointment page with pre-selected service
const quickSelectService = (serviceName) => {
    window.location.href = `randevu_formu.html?service=${encodeURIComponent(serviceName)}`;
};

// Redirect to appointment page with pre-selected specialist
const quickSelectExpert = (expertName) => {
    window.location.href = `randevu_formu.html?expert=${encodeURIComponent(expertName)}`;
};

// Check URL parameters on page load and configure form defaults
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);

    ['service', 'expert'].forEach(key => {
        const val = urlParams.get(key);
        const el = document.getElementById(key);
        if (val && el) el.value = val;
    });

    // Prevent selecting past dates
    const dateInput = document.getElementById('date');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }
});

// Price List: Apply both search text and category filter simultaneously
function applyTableFilters() {
    const searchText = (document.getElementById('searchInput')?.value || '').toUpperCase().trim();

    document.querySelectorAll('#priceTable tbody tr').forEach(tr => {
        const matchesCategory = activeTableCategory === 'all' || tr.dataset.category === activeTableCategory;
        const matchesSearch = tr.innerText.toUpperCase().includes(searchText);
        tr.style.display = (matchesCategory && matchesSearch) ? '' : 'none';
    });
}

function filterCategory(cat, event) {
    activeTableCategory = cat;
    document.querySelectorAll('.table-controls .filter-btn').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget.classList.add('active');
    applyTableFilters();
}

// Appointment Form Submit Handler
function handleFormSubmit(event) {
    event.preventDefault();

    const getVal = id => document.getElementById(id).value;
    const modalMsg = document.getElementById('modalMessage');

    modalMsg.innerHTML = `Dear <strong>${getVal('fullName')}</strong>,<br>Your appointment request for <strong>${getVal('service')}</strong> (${getVal('expert')}) on <strong>${getVal('date')}</strong> at <strong>${getVal('time')}</strong> has been received. A confirmation message will be sent to your phone shortly.`;

    document.getElementById('modalOverlay').style.display = 'flex';
    event.target.reset();
}

// Close Modal
const closeModal = () => {
    document.getElementById('modalOverlay').style.display = 'none';
};