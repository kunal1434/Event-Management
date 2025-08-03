// Event Management System JavaScript

// Application state
let appState = {
    categories: [],
    events: [],
    currentCategoryId: null,
    currentEventId: null,
    countdownInterval: null,
    deleteTarget: null
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadSampleData();
    setupEventListeners();
    showView('category-list');
    renderCategories();
}

// Load sample data
function loadSampleData() {
    const sampleData = {
        "categories": [
            {"id": 1, "name": "Conferences"},
            {"id": 2, "name": "Workshops"},
            {"id": 3, "name": "Meetings"},
            {"id": 4, "name": "Social Events"}
        ],
        "events": [
            {
                "id": 1,
                "name": "Annual Tech Conference",
                "category_id": 1,
                "start_date": "2025-09-15T09:00",
                "end_date": "2025-09-17T18:00",
                "priority": 9,
                "description": "Annual technology conference featuring latest innovations",
                "location": "Convention Center, Mumbai",
                "organizer": "Tech India"
            },
            {
                "id": 2,
                "name": "Python Workshop",
                "category_id": 2,
                "start_date": "2025-08-20T10:00",
                "end_date": "2025-08-20T16:00",
                "priority": 7,
                "description": "Hands-on Python programming workshop for beginners",
                "location": "Training Center, Bangalore",
                "organizer": "CodeAcademy"
            },
            {
                "id": 3,
                "name": "Team Meeting",
                "category_id": 3,
                "start_date": "2025-08-10T14:00",
                "end_date": "2025-08-10T15:30",
                "priority": 5,
                "description": "Monthly team sync and project updates",
                "location": "Conference Room A",
                "organizer": "Project Manager"
            },
            {
                "id": 4,
                "name": "Company Picnic",
                "category_id": 4,
                "start_date": "2025-08-25T11:00",
                "end_date": "2025-08-25T17:00",
                "priority": 3,
                "description": "Annual company outing and team building",
                "location": "Lonavala Resort",
                "organizer": "HR Team"
            },
            {
                "id": 5,
                "name": "AI Summit",
                "category_id": 1,
                "start_date": "2025-10-01T09:00",
                "end_date": "2025-10-03T17:00",
                "priority": 10,
                "description": "Artificial Intelligence summit with industry leaders",
                "location": "HICC, Hyderabad",
                "organizer": "AI India"
            },
            {
                "id": 6,
                "name": "Web Development Bootcamp",
                "category_id": 2,
                "start_date": "2025-09-05T09:00",
                "end_date": "2025-09-07T18:00",
                "priority": 8,
                "description": "Intensive 3-day web development bootcamp",
                "location": "Tech Park, Pune",
                "organizer": "WebDev Academy"
            }
        ]
    };

    appState.categories = sampleData.categories;
    appState.events = sampleData.events;
}

// Setup event listeners
function setupEventListeners() {
    // Category form
    document.getElementById('create-category-form').addEventListener('submit', handleCreateCategory);
    
    // Event forms
    document.getElementById('create-event-form').addEventListener('submit', handleCreateEvent);
    document.getElementById('update-event-form').addEventListener('submit', handleUpdateEvent);
    
    // Modal close events
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal();
            closeDeleteModal();
        }
    });
}

// View management
function showView(viewId) {
    // Hide all views
    const views = document.querySelectorAll('.view-section');
    views.forEach(view => view.classList.add('hidden'));
    
    // Show requested view
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.remove('hidden');
    }
    
    // Clear countdown interval when switching views
    if (appState.countdownInterval) {
        clearInterval(appState.countdownInterval);
        appState.countdownInterval = null;
    }
    
    // View-specific actions
    switch(viewId) {
        case 'create-event':
            // Small delay to ensure DOM is ready
            setTimeout(() => {
                populateCategoryDropdown();
            }, 50);
            break;
        case 'event-chart':
            renderEventChart();
            break;
        case 'category-events':
            startCountdownTimers();
            break;
    }
}

// Category management
function renderCategories() {
    const tbody = document.getElementById('categories-table-body');
    tbody.innerHTML = '';
    
    appState.categories.forEach(category => {
        const eventCount = getEventCountForCategory(category.id);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <a href="#" class="category-link" onclick="showCategoryEvents(${category.id})">${category.name}</a>
            </td>
            <td>
                <span class="category-count">${eventCount}</span>
            </td>
            <td>
                <button class="btn btn--primary btn--sm" onclick="showDeleteModal('category', ${category.id}, '${category.name}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function handleCreateCategory(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name').trim();
    
    if (!name) {
        showAlert('Category name is required', 'error');
        return;
    }
    
    // Check for duplicate names
    if (appState.categories.find(cat => cat.name.toLowerCase() === name.toLowerCase())) {
        showAlert('Category with this name already exists', 'error');
        return;
    }
    
    const newCategory = {
        id: Math.max(...appState.categories.map(c => c.id), 0) + 1,
        name: name
    };
    
    appState.categories.push(newCategory);
    showAlert('Category created successfully', 'success');
    e.target.reset();
    showView('category-list');
    renderCategories();
}

function deleteCategory(categoryId) {
    const hasEvents = appState.events.some(event => event.category_id === categoryId);
    if (hasEvents) {
        showAlert('Cannot delete category with existing events', 'error');
        return;
    }
    
    appState.categories = appState.categories.filter(cat => cat.id !== categoryId);
    renderCategories();
    showAlert('Category deleted successfully', 'success');
}

function getEventCountForCategory(categoryId) {
    return appState.events.filter(event => event.category_id === categoryId).length;
}

// Event management
function showCategoryEvents(categoryId) {
    appState.currentCategoryId = categoryId;
    const category = appState.categories.find(cat => cat.id === categoryId);
    
    if (category) {
        document.getElementById('category-events-title').textContent = `${category.name} Events`;
        renderCategoryEvents(categoryId);
        showView('category-events');
    }
}

function renderCategoryEvents(categoryId) {
    const tbody = document.getElementById('events-table-body');
    tbody.innerHTML = '';
    
    const categoryEvents = appState.events.filter(event => event.category_id === categoryId);
    
    if (categoryEvents.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted">No events found for this category</td>
            </tr>
        `;
        return;
    }
    
    categoryEvents.forEach(event => {
        const row = document.createElement('tr');
        const priorityClass = getPriorityClass(event.priority);
        
        row.innerHTML = `
            <td>${event.name}</td>
            <td>${formatDateTime(event.start_date)}</td>
            <td>
                <div id="countdown-${event.id}" class="countdown-timer"></div>
            </td>
            <td>
                <span class="priority-badge ${priorityClass}">${event.priority}</span>
            </td>
            <td class="action-buttons">
                <button class="btn btn--primary btn--sm" onclick="showUpdateEvent(${event.id})">Update</button>
                <button class="btn btn--primary btn--sm" onclick="showDeleteModal('event', ${event.id}, '${escapeQuotes(event.name)}')">Delete</button>
                <button class="btn btn--outline btn--sm" onclick="showEventDetails(${event.id})">Details</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function handleCreateEvent(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const startDate = new Date(formData.get('start_date'));
    const endDate = new Date(formData.get('end_date'));
    
    if (endDate <= startDate) {
        showAlert('End date must be after start date', 'error');
        return;
    }
    
    const newEvent = {
        id: Math.max(...appState.events.map(e => e.id), 0) + 1,
        name: formData.get('name'),
        category_id: parseInt(formData.get('category')),
        start_date: formData.get('start_date'),
        end_date: formData.get('end_date'),
        priority: parseInt(formData.get('priority')),
        description: formData.get('description') || '',
        location: formData.get('location') || '',
        organizer: formData.get('organizer') || ''
    };
    
    appState.events.push(newEvent);
    showAlert('Event created successfully', 'success');
    e.target.reset();
    goBackToEvents();
}

function showUpdateEvent(eventId) {
    const event = appState.events.find(e => e.id === eventId);
    if (!event) return;
    
    appState.currentEventId = eventId;
    
    // Populate form
    document.getElementById('update-event-id').value = event.id;
    document.getElementById('update-event-name').value = event.name;
    document.getElementById('update-event-start-date').value = event.start_date;
    document.getElementById('update-event-end-date').value = event.end_date;
    document.getElementById('update-event-priority').value = event.priority;
    document.getElementById('update-event-description').value = event.description;
    document.getElementById('update-event-location').value = event.location;
    document.getElementById('update-event-organizer').value = event.organizer;
    
    showView('update-event');
}

function handleUpdateEvent(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const eventId = parseInt(formData.get('id') || document.getElementById('update-event-id').value);
    
    const startDate = new Date(formData.get('start_date'));
    const endDate = new Date(formData.get('end_date'));
    
    if (endDate <= startDate) {
        showAlert('End date must be after start date', 'error');
        return;
    }
    
    const eventIndex = appState.events.findIndex(e => e.id === eventId);
    if (eventIndex === -1) return;
    
    appState.events[eventIndex] = {
        ...appState.events[eventIndex],
        name: formData.get('name'),
        start_date: formData.get('start_date'),
        end_date: formData.get('end_date'),
        priority: parseInt(formData.get('priority')),
        description: formData.get('description') || '',
        location: formData.get('location') || '',
        organizer: formData.get('organizer') || ''
    };
    
    showAlert('Event updated successfully', 'success');
    goBackToEvents();
}

function deleteEvent(eventId) {
    appState.events = appState.events.filter(event => event.id !== eventId);
    if (appState.currentCategoryId) {
        renderCategoryEvents(appState.currentCategoryId);
    }
    renderCategories(); // Update category counts
    showAlert('Event deleted successfully', 'success');
}

function goBackToEvents() {
    if (appState.currentCategoryId) {
        showCategoryEvents(appState.currentCategoryId);
    } else {
        showView('category-list');
    }
}

// Event details modal
function showEventDetails(eventId) {
    const event = appState.events.find(e => e.id === eventId);
    if (!event) return;
    
    const category = appState.categories.find(cat => cat.id === event.category_id);
    
    document.getElementById('modal-event-title').textContent = event.name;
    document.getElementById('modal-event-details').innerHTML = `
        <p><strong>Name:</strong> ${event.name}</p>
        <p><strong>Category:</strong> ${category ? category.name : 'Unknown'}</p>
        <p><strong>Start Date:</strong> ${formatDateTime(event.start_date)}</p>
        <p><strong>End Date:</strong> ${formatDateTime(event.end_date)}</p>
        <p><strong>Priority:</strong> ${event.priority}</p>
        <p><strong>Description:</strong> ${event.description || 'No description'}</p>
        <p><strong>Location:</strong> ${event.location || 'No location specified'}</p>
        <p><strong>Organizer:</strong> ${event.organizer || 'No organizer specified'}</p>
    `;
    
    document.getElementById('event-modal').classList.remove('hidden');
}

// Delete confirmation modal
function showDeleteModal(type, id, name) {
    appState.deleteTarget = { type, id, name };
    document.getElementById('delete-confirmation-text').textContent = 
        `Are you sure you want to delete ${type} "${name}"?`;
    document.getElementById('delete-modal').classList.remove('hidden');
}

function confirmDelete() {
    if (!appState.deleteTarget) return;
    
    const { type, id } = appState.deleteTarget;
    
    if (type === 'category') {
        deleteCategory(id);
    } else if (type === 'event') {
        deleteEvent(id);
    }
    
    closeDeleteModal();
}

function closeModal() {
    document.getElementById('event-modal').classList.add('hidden');
}

function closeDeleteModal() {
    document.getElementById('delete-modal').classList.add('hidden');
    appState.deleteTarget = null;
}

// Countdown timers
function startCountdownTimers() {
    if (appState.countdownInterval) {
        clearInterval(appState.countdownInterval);
    }
    
    appState.countdownInterval = setInterval(updateCountdownTimers, 1000);
    updateCountdownTimers(); // Initial update
}

function updateCountdownTimers() {
    const categoryEvents = appState.events.filter(event => 
        event.category_id === appState.currentCategoryId
    );
    
    categoryEvents.forEach(event => {
        const countdownElement = document.getElementById(`countdown-${event.id}`);
        if (!countdownElement) return;
        
        const startDate = new Date(event.start_date);
        const now = new Date();
        const timeDiff = startDate - now;
        
        if (timeDiff > 0) {
            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
            
            countdownElement.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
            countdownElement.classList.remove('countdown-expired');
        } else {
            countdownElement.textContent = 'Event has started';
            countdownElement.classList.add('countdown-expired');
        }
    });
}

// Sorting
function sortEventsByPriority() {
    if (!appState.currentCategoryId) return;
    
    const categoryEvents = appState.events.filter(event => 
        event.category_id === appState.currentCategoryId
    );
    
    categoryEvents.sort((a, b) => b.priority - a.priority);
    
    const tbody = document.getElementById('events-table-body');
    tbody.innerHTML = '';
    
    categoryEvents.forEach(event => {
        const row = document.createElement('tr');
        const priorityClass = getPriorityClass(event.priority);
        
        row.innerHTML = `
            <td>${event.name}</td>
            <td>${formatDateTime(event.start_date)}</td>
            <td>
                <div id="countdown-${event.id}" class="countdown-timer"></div>
            </td>
            <td>
                <span class="priority-badge ${priorityClass}">${event.priority}</span>
            </td>
            <td class="action-buttons">
                <button class="btn btn--primary btn--sm" onclick="showUpdateEvent(${event.id})">Update</button>
                <button class="btn btn--primary btn--sm" onclick="showDeleteModal('event', ${event.id}, '${escapeQuotes(event.name)}')">Delete</button>
                <button class="btn btn--outline btn--sm" onclick="showEventDetails(${event.id})">Details</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    startCountdownTimers();
}

// Chart functionality
function renderEventChart() {
    const ctx = document.getElementById('pending-events-chart').getContext('2d');
    
    // Clear existing chart
    if (window.eventChart) {
        window.eventChart.destroy();
    }
    
    const pendingCounts = {};
    const now = new Date();
    
    appState.categories.forEach(category => {
        const pendingEvents = appState.events.filter(event => 
            event.category_id === category.id && new Date(event.start_date) > now
        );
        pendingCounts[category.name] = pendingEvents.length;
    });
    
    const labels = Object.keys(pendingCounts);
    const data = Object.values(pendingCounts);
    const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'];
    
    window.eventChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Pending Events',
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderColor: colors.slice(0, labels.length),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Pending Events by Category'
                }
            }
        }
    });
}

// Utility functions
function populateCategoryDropdown() {
    const select = document.getElementById('event-category');
    if (!select) {
        console.error('Category dropdown not found');
        return;
    }
    
    // Clear existing options
    select.innerHTML = '<option value="">Select category</option>';
    
    // Add category options
    appState.categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        select.appendChild(option);
    });
    
    console.log('Category dropdown populated with', appState.categories.length, 'categories');
}

function getPriorityClass(priority) {
    if (priority >= 7) return 'priority-high';
    if (priority >= 4) return 'priority-medium';
    return 'priority-low';
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeQuotes(str) {
    return str.replace(/'/g, "\\'");
}

function showAlert(message, type = 'success') {
    const alertContainer = document.getElementById('alert-container');
    alertContainer.classList.remove('hidden');
    
    const alert = document.createElement('div');
    alert.className = `alert alert--${type}`;
    alert.textContent = message;
    
    alertContainer.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
        if (alertContainer.children.length === 0) {
            alertContainer.classList.add('hidden');
        }
    }, 4000);
}

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    if (appState.countdownInterval) {
        clearInterval(appState.countdownInterval);
    }
});