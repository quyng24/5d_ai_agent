// Global Application State
let state = {
    notes: [],
    filteredNotes: [],
    currentTypeFilter: 'all',
    searchQuery: '',
    selectedNote: null,
    isLoading: false
};

// DOM Elements Cache
const DOM = {
    refreshBtn: document.getElementById('refreshBtn'),
    refreshIcon: document.getElementById('refreshIcon'),
    statusText: document.getElementById('statusText'),
    searchInput: document.getElementById('searchInput'),
    clearSearch: document.getElementById('clearSearch'),
    filterOptions: document.getElementById('filterOptions'),
    feedContainer: document.getElementById('feedContainer'),
    feedContent: document.getElementById('feedContent'),
    skeletonLoader: document.getElementById('skeletonLoader'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    infoAlert: document.getElementById('infoAlert'),
    alertMessage: document.getElementById('alertMessage'),
    
    // Stats elements
    statDaysCount: document.getElementById('statDaysCount'),
    statTotalItems: document.getElementById('statTotalItems'),
    countAll: document.getElementById('count-all'),
    countFeature: document.getElementById('count-feature'),
    countChange: document.getElementById('count-change'),
    countIssue: document.getElementById('count-issue'),
    countDeprecation: document.getElementById('count-deprecation'),
    
    // Modal elements
    tweetModal: document.getElementById('tweetModal'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    modalSourceBadge: document.getElementById('modalSourceBadge'),
    modalSourceDate: document.getElementById('modalSourceDate'),
    modalSourceText: document.getElementById('modalSourceText'),
    tweetTextarea: document.getElementById('tweetTextarea'),
    charProgressCircle: document.getElementById('charProgressCircle'),
    charCountLabel: document.getElementById('charCountLabel'),
    sendTweetBtn: document.getElementById('sendTweetBtn'),
    presetButtons: document.querySelectorAll('.preset-btn')
};

// Circle progress settings for character counter
let ringCircumference = 0;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initProgressRing();
    bindEvents();
    fetchReleaseNotes();
});

// Initialize SVG Progress Ring for character count
function initProgressRing() {
    const radius = DOM.charProgressCircle.r.baseVal.value;
    ringCircumference = radius * 2 * Math.PI;
    DOM.charProgressCircle.style.strokeDasharray = `${ringCircumference} ${ringCircumference}`;
    DOM.charProgressCircle.style.strokeDashoffset = ringCircumference;
}

// Bind User Actions & Inputs
function bindEvents() {
    // Refresh Button Click
    DOM.refreshBtn.addEventListener('click', () => {
        if (!state.isLoading) {
            fetchReleaseNotes();
        }
    });

    // Reset Filters Button Click
    DOM.resetFiltersBtn.addEventListener('click', resetFilters);

    // Live Search
    DOM.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        DOM.clearSearch.style.display = state.searchQuery ? 'flex' : 'none';
        applyFiltersAndRender();
    });

    // Clear Search Input
    DOM.clearSearch.addEventListener('click', () => {
        DOM.searchInput.value = '';
        state.searchQuery = '';
        DOM.clearSearch.style.display = 'none';
        applyFiltersAndRender();
        DOM.searchInput.focus();
    });

    // Category Filter Selection
    DOM.filterOptions.addEventListener('click', (e) => {
        const filterBtn = e.target.closest('.filter-btn');
        if (!filterBtn) return;

        // Toggle Active Button
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        filterBtn.classList.add('active');

        state.currentTypeFilter = filterBtn.dataset.type;
        applyFiltersAndRender();
    });

    // Modal Close
    DOM.closeModalBtn.addEventListener('click', closeTweetModal);
    DOM.tweetModal.addEventListener('click', (e) => {
        if (e.target === DOM.tweetModal) closeTweetModal();
    });

    // Textarea character limit counting
    DOM.tweetTextarea.addEventListener('input', updateCharCounter);

    // Modal Template Preset Buttons
    DOM.presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const presetType = btn.dataset.template;
            generateTweetDraft(presetType);
        });
    });

    // Send Tweet to X
    DOM.sendTweetBtn.addEventListener('click', publishTweet);
}

// Fetch Release Notes from backend Flask API
async function fetchReleaseNotes() {
    setLoadingState(true);
    try {
        const response = await fetch('/api/notes');
        const data = await response.json();
        
        if (data.success) {
            state.notes = data.notes;
            state.filteredNotes = [...data.notes];
            
            // Render Stats & Badges counts
            updateFiltersStats();
            
            // Apply any filters already selected and render
            applyFiltersAndRender();
            
            // Alert user if fallback is used
            if (data.fallback_used) {
                showAlert('Could not contact live feed. Showing cached release notes.', 'warning');
            } else {
                showAlert('Successfully synced latest release notes from Google Cloud.', 'success');
            }
        } else {
            throw new Error(data.error || 'Failed to fetch release notes');
        }
    } catch (error) {
        console.error('Error fetching release notes:', error);
        showAlert(`Error: ${error.message || 'Check server connection.'}`, 'error');
    } finally {
        setLoadingState(false);
    }
}

// Manage visual loading indicator
function setLoadingState(loading) {
    state.isLoading = loading;
    if (loading) {
        DOM.refreshIcon.classList.add('spinning');
        DOM.refreshBtn.disabled = true;
        DOM.statusText.textContent = 'Syncing...';
        DOM.statusText.previousElementSibling.className = 'status-dot loading';
        
        DOM.skeletonLoader.style.display = 'block';
        DOM.feedContent.style.display = 'none';
        DOM.emptyState.style.display = 'none';
    } else {
        DOM.refreshIcon.classList.remove('spinning');
        DOM.refreshBtn.disabled = false;
        DOM.statusText.textContent = 'Feed connected';
        DOM.statusText.previousElementSibling.className = 'status-dot green';
        DOM.skeletonLoader.style.display = 'none';
        DOM.feedContent.style.display = 'block';
    }
}

// Alert Message bar manager
function showAlert(message, type) {
    DOM.alertMessage.textContent = message;
    DOM.infoAlert.className = `info-alert ${type || 'info'}`;
    
    // Change Alert icon based on type
    const icon = DOM.infoAlert.querySelector('.alert-icon');
    if (type === 'error') {
        icon.textContent = 'error';
    } else if (type === 'warning') {
        icon.textContent = 'warning';
    } else {
        icon.textContent = 'check_circle';
    }
    
    DOM.infoAlert.style.display = 'flex';
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        DOM.infoAlert.style.display = 'none';
    }, 6000);
}

// Reset Search & Category Filters
function resetFilters() {
    DOM.searchInput.value = '';
    state.searchQuery = '';
    DOM.clearSearch.style.display = 'none';
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-type="all"]').classList.add('active');
    state.currentTypeFilter = 'all';
    
    applyFiltersAndRender();
}

// Calculate counters for release categories
function updateFiltersStats() {
    const stats = {
        all: state.notes.length,
        feature: 0,
        change: 0,
        issue: 0,
        deprecation: 0
    };
    
    const uniqueDates = new Set();
    
    state.notes.forEach(note => {
        uniqueDates.add(note.date);
        const type = note.type.toLowerCase();
        if (stats.hasOwnProperty(type)) {
            stats[type]++;
        } else {
            // Unmapped types fall into 'change' or similar, but we count them here
            stats.change++;
        }
    });

    // Update Sidebar Widget Counters
    DOM.statTotalItems.textContent = stats.all;
    DOM.statDaysCount.textContent = uniqueDates.size;
    DOM.countAll.textContent = stats.all;
    DOM.countFeature.textContent = stats.feature;
    DOM.countChange.textContent = stats.change;
    DOM.countIssue.textContent = stats.issue;
    DOM.countDeprecation.textContent = stats.deprecation;
}

// Perform client-side filter and search calculations, then trigger render
function applyFiltersAndRender() {
    state.filteredNotes = state.notes.filter(note => {
        // 1. Filter by category
        const typeMatch = state.currentTypeFilter === 'all' || 
                          note.type.toLowerCase() === state.currentTypeFilter;
        
        // 2. Filter by search text query
        const textToSearch = `${note.type} ${note.date} ${note.description_text}`.toLowerCase();
        const searchMatch = !state.searchQuery || textToSearch.includes(state.searchQuery);
        
        return typeMatch && searchMatch;
    });

    renderFeed();
}

// Render release card structure grouped by date
function renderFeed() {
    DOM.feedContent.innerHTML = '';
    
    if (state.filteredNotes.length === 0) {
        DOM.emptyState.style.display = 'flex';
        return;
    }
    
    DOM.emptyState.style.display = 'none';
    
    // Group notes by date
    const groups = {};
    state.filteredNotes.forEach(note => {
        if (!groups[note.date]) {
            groups[note.date] = [];
        }
        groups[note.date].push(note);
    });
    
    // Render grouped layout
    for (const [dateStr, notes] of Object.entries(groups)) {
        const groupEl = document.createElement('div');
        groupEl.className = 'date-group';
        
        // Date Section Sticky Header
        const headerEl = document.createElement('div');
        headerEl.className = 'date-header';
        headerEl.innerHTML = `<h2>${dateStr}</h2>`;
        groupEl.appendChild(headerEl);
        
        // Add all cards under this date
        notes.forEach(note => {
            const card = createReleaseCard(note);
            groupEl.appendChild(card);
        });
        
        DOM.feedContent.appendChild(groupEl);
    }
}

// Create individual Release Note UI Card
function createReleaseCard(note) {
    const card = document.createElement('div');
    card.className = 'release-card';
    card.dataset.id = note.id;
    
    const lowerType = note.type.toLowerCase();
    let badgeClass = 'update';
    if (['feature', 'change', 'issue', 'deprecation'].includes(lowerType)) {
        badgeClass = lowerType;
    }
    
    // Icon selection based on update type
    let typeIcon = 'info';
    if (lowerType === 'feature') typeIcon = 'rocket';
    else if (lowerType === 'change') typeIcon = 'sync_alt';
    else if (lowerType === 'issue') typeIcon = 'warning';
    else if (lowerType === 'deprecation') typeIcon = 'delete_sweep';

    card.innerHTML = `
        <div class="card-header-row">
            <div class="badge-wrapper">
                <span class="type-badge ${badgeClass}">
                    <span class="material-symbols-outlined" style="font-size: 14px; vertical-align: middle;">${typeIcon}</span>
                    ${note.type}
                </span>
            </div>
            <div class="card-date">${note.date}</div>
        </div>
        <div class="card-body">
            ${note.description_html}
        </div>
        <div class="card-footer">
            ${note.link ? `
                <a href="${note.link}" target="_blank" rel="noopener noreferrer" class="btn-card-action">
                    <span class="material-symbols-outlined" style="font-size:16px;">open_in_new</span>
                    Source Link
                </a>
            ` : ''}
            <button class="btn-card-action btn-card-tweet" onclick="openTweetComposer('${note.id}')">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="vertical-align: middle;">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                Tweet Update
            </button>
        </div>
    `;
    
    return card;
}

// Open modal drawer and load selected update text
window.openTweetComposer = function(noteId) {
    const note = state.notes.find(n => n.id === noteId);
    if (!note) return;
    
    state.selectedNote = note;
    
    // Set Modal Source Info
    DOM.modalSourceDate.textContent = note.date;
    DOM.modalSourceText.textContent = note.description_text;
    
    const lowerType = note.type.toLowerCase();
    DOM.modalSourceBadge.textContent = note.type;
    DOM.modalSourceBadge.className = `type-badge ${['feature', 'change', 'issue', 'deprecation'].includes(lowerType) ? lowerType : 'update'}`;
    
    // Populate default casual template
    generateTweetDraft('casual');
    
    // Show Modal
    DOM.tweetModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Lock background scroll
    DOM.tweetTextarea.focus();
};

function closeTweetModal() {
    DOM.tweetModal.style.display = 'none';
    document.body.style.overflow = '';
    state.selectedNote = null;
}

// Pre-fill tweet template contents
function generateTweetDraft(type) {
    if (!state.selectedNote) return;
    
    const note = state.selectedNote;
    const date = note.date;
    const noteType = note.type;
    const desc = note.description_text;
    const link = note.link || 'https://cloud.google.com/bigquery/docs/release-notes';
    
    let draft = '';
    
    // Max length for description section to stay under Twitter 280-char limit
    // Account for prefix, tags, link which take up ~100 characters.
    const maxDescLen = 130;
    const truncatedDesc = desc.length > maxDescLen ? `${desc.substring(0, maxDescLen - 3)}...` : desc;

    if (type === 'casual') {
        // Informative/Developer focus
        draft = `🚀 BigQuery ${noteType} (${date}):\n"${truncatedDesc}"\n\nDetails here: ${link}\n#BigQuery #GoogleCloud`;
    } else if (type === 'short') {
        // Compact/Aggressive
        const ultraTruncated = desc.length > 180 ? `${desc.substring(0, 177)}...` : desc;
        draft = `⚡ BigQuery ${noteType}: ${ultraTruncated} #BigQuery ${link}`;
    } else if (type === 'formal') {
        // Official GCP release structure
        draft = `📢 Google Cloud Release Update | BigQuery\nType: ${noteType}\nDate: ${date}\n\n"${truncatedDesc}"\n\nDocs: ${link}`;
    }

    DOM.tweetTextarea.value = draft;
    updateCharCounter();
}

// Track characters limit (280) and set graphic ring offset
function updateCharCounter() {
    const text = DOM.tweetTextarea.value;
    const length = text.length;
    const limit = 280;
    const remaining = limit - length;
    
    // Update Counter Label
    DOM.charCountLabel.textContent = remaining;
    
    // Update Circle Progress bar
    let progress = Math.min(length / limit, 1);
    const strokeDashoffset = ringCircumference - (progress * ringCircumference);
    DOM.charProgressCircle.style.strokeDashoffset = strokeDashoffset;
    
    // Visual indicators & styling limits
    const composerCard = document.querySelector('.tweet-composer-card');
    composerCard.classList.remove('warning', 'error');
    DOM.sendTweetBtn.disabled = false;
    
    if (remaining <= 20 && remaining >= 0) {
        composerCard.classList.add('warning');
    } else if (remaining < 0) {
        composerCard.classList.add('error');
        DOM.sendTweetBtn.disabled = true;
    }
}

// Open X/Twitter Intent Composer link on external page
function publishTweet() {
    const text = DOM.tweetTextarea.value;
    const limit = 280;
    
    if (text.length > limit) {
        showAlert('Tweet text exceeds the 280-character limit.', 'error');
        return;
    }
    
    // Twitter Web Intent API endpoint
    const twitterIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    
    // Open in separate browser page
    window.open(twitterIntentUrl, '_blank', 'noopener,noreferrer');
    
    // Close composer modal after trigger
    closeTweetModal();
    showAlert('Opened X/Twitter composer in a new tab!', 'success');
}
