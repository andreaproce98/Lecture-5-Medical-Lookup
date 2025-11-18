let medications = [];

async function loadMedications() {
    try {
        const response = await fetch('medications.csv');
        const csvText = await response.text();
        medications = parseCSV(csvText);
        console.log('Medications loaded:', medications.length);
    } catch (error) {
        console.error('Error loading medications:', error);
    }
}

function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',');
    const data = [];

    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);
        if (values.length === headers.length) {
            const medication = {};
            headers.forEach((header, index) => {
                medication[header.trim()] = values[index].trim();
            });
            data.push(medication);
        }
    }

    return data;
}

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    
    result.push(current);
    return result;
}

function searchMedications(query) {
    if (!query || query.trim() === '') {
        return [];
    }

    const searchTerm = query.toLowerCase().trim();
    
    return medications.filter(med => {
        const genericName = med['Generic Name'].toLowerCase();
        const brandNames = med['Brand Names'].toLowerCase();
        
        return genericName.includes(searchTerm) || 
               brandNames.includes(searchTerm);
    });
}

function displaySearchResults(results, query) {
    const searchResults = document.getElementById('search-results');
    const medicationDetail = document.getElementById('medication-detail');
    const errorMessage = document.getElementById('error-message');

    medicationDetail.style.display = 'none';
    errorMessage.style.display = 'none';

    if (results.length === 0 && query.trim() !== '') {
        showNoResults(query);
        searchResults.innerHTML = '';
        return;
    }

    if (results.length === 0) {
        searchResults.innerHTML = '';
        return;
    }

    searchResults.innerHTML = results.map(med => `
        <div class="result-item" onclick="showMedicationDetail('${escapeHtml(med['Generic Name'])}')">
            <h4>${escapeHtml(med['Generic Name'])}</h4>
            <p>${escapeHtml(med['Brand Names'])}</p>
        </div>
    `).join('');
}

function showMedicationDetail(genericName) {
    const medication = medications.find(med => 
        med['Generic Name'] === genericName
    );

    if (!medication) return;

    document.getElementById('med-generic-name').textContent = medication['Generic Name'];
    document.getElementById('med-brand-names').textContent = medication['Brand Names'];
    document.getElementById('med-primary-use').textContent = medication['Primary Use'];
    document.getElementById('med-how-to-take').textContent = medication['How to Take'];
    document.getElementById('med-warnings').textContent = medication['Warnings'];
    document.getElementById('med-side-effects').textContent = medication['Common Side Effects'];

    document.getElementById('search-section').style.display = 'none';
    document.getElementById('error-message').style.display = 'none';
    document.getElementById('medication-detail').style.display = 'block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showNoResults(query) {
    const errorMessage = document.getElementById('error-message');
    const errorText = document.getElementById('error-text');
    const availableList = document.getElementById('available-medications');

    errorText.textContent = `No medication found for "${query}"`;
    
    availableList.innerHTML = `
        <h4>Available medications - click to view:</h4>
        ${medications.map(med => `
            <button onclick="showMedicationDetail('${escapeHtml(med['Generic Name'])}')">${escapeHtml(med['Generic Name'])} (${escapeHtml(med['Brand Names'])})</button>
        `).join('')}
    `;

    errorMessage.style.display = 'block';
}

function resetSearch() {
    document.getElementById('medication-search').value = '';
    document.getElementById('search-results').innerHTML = '';
    document.getElementById('error-message').style.display = 'none';
    document.getElementById('medication-detail').style.display = 'none';
    document.getElementById('search-section').style.display = 'block';
    
    document.getElementById('medication-search').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', function() {
    loadMedications();

    const searchInput = document.getElementById('medication-search');
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value;
        const results = searchMedications(query);
        displaySearchResults(results, query);
    });

    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = e.target.value;
            const results = searchMedications(query);
            if (results.length === 1) {
                showMedicationDetail(results[0]['Generic Name']);
            }
        }
    });

    const searchAgainBtn = document.getElementById('search-again-btn');
    searchAgainBtn.addEventListener('click', resetSearch);

    searchInput.focus();
});
