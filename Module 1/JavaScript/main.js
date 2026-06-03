console.log('Welcome to the Community Portal');

const mockApiUrl = 'mock-events.json';
const eventList = document.querySelector('#eventList');
const selectedEvent = document.querySelector('#selectedEvent');
const registrationForm = document.querySelector('#registrationForm');
const submissionMessage = document.querySelector('#submissionMessage');
const loadingSpinner = document.querySelector('#loadingSpinner');
const musicList = document.querySelector('#musicList');
const eventSummary = document.querySelector('#eventSummary');
const liveEventCount = document.querySelector('#liveEventCount');
const totalRegistrations = document.querySelector('#totalRegistrations');
const searchInput = document.querySelector('#searchName');
const filterCategory = document.querySelector('#filterCategory');

let allEvents = [];

const registrationTracker = (() => {
  const counts = {};
  return {
    increment(category) {
      counts[category] = (counts[category] || 0) + 1;
      return counts[category];
    },
    getTotal(category) {
      return counts[category] || 0;
    },
    getAll() {
      return { ...counts };
    }
  };
})();

class Event {
  constructor(name, date, category, availableSeats = 20, location = 'Town Hall', description = '') {
    this.id = `${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString().slice(-5)}`;
    this.name = name;
    this.date = date;
    this.category = category;
    this.availableSeats = availableSeats;
    this.location = location;
    this.description = description;
  }

  checkAvailability() {
    return this.availableSeats > 0 ? `${this.availableSeats} seats left` : 'Sold out';
  }
}

Event.prototype.details = function () {
  return Object.entries(this).map(([key, value]) => `${key}: ${value}`).join(' | ');
};

function addEvent(name, date, category, availableSeats = 20, location = 'Town Hall', description = '') {
  const event = new Event(name, date, category, availableSeats, location, description);
  allEvents.push(event);
  return event;
}

function updateSummary() {
  const clone = [...allEvents];
  const musicEvents = clone.filter((event) => event.category === 'music');
  const mappedTitles = musicEvents.map((event) => `${event.name} — ${event.location}`);

  musicList.innerHTML = '';
  mappedTitles.forEach((entry) => {
    const li = document.createElement('li');
    li.textContent = entry;
    musicList.appendChild(li);
  });

  eventSummary.innerHTML = '';
  const summaryEntries = [
    {
      title: 'Tracked categories',
      text: Object.entries(registrationTracker.getAll()).length ? Object.entries(registrationTracker.getAll()).map(([key, value]) => `${key}: ${value}`).join(', ') : 'No registrations yet'
    },
    {
      title: 'Capacity insights',
      text: allEvents.map((event) => `${event.name}: ${event.checkAvailability()}`).join(' • ')
    },
    {
      title: 'Object inspection',
      text: allEvents.length ? Object.entries(allEvents[0]).map(([key, value]) => `${key}=${value}`).join(' • ') : 'No events loaded yet'
    }
  ];

  summaryEntries.forEach((entry) => {
    const article = document.createElement('article');
    article.className = 'summary-item';
    article.innerHTML = `<h3>${entry.title}</h3><p>${entry.text}</p>`;
    eventSummary.appendChild(article);
  });
}

function displayEvents(events = allEvents) {
  eventList.innerHTML = '';

  events.forEach((event) => {
    const { name, date, category, availableSeats, location, description } = event;
    const card = document.createElement('article');
    card.className = 'event-card';
    card.id = `event-${event.id}`;

    const cardTitle = document.createElement('div');
    cardTitle.className = 'event-card-top';
    const titleGroup = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.textContent = name;
    const meta = document.createElement('p');
    meta.className = 'event-copy';
    meta.textContent = `${date} • ${location}`;
    titleGroup.append(h3, meta);

    const categoryBadge = document.createElement('span');
    categoryBadge.className = 'badge';
    categoryBadge.textContent = category;
    cardTitle.append(titleGroup, categoryBadge);

    const descriptionBlock = document.createElement('p');
    descriptionBlock.className = 'event-copy';
    descriptionBlock.textContent = description;

    const metaRow = document.createElement('div');
    metaRow.className = 'meta-row';
    const seatsBadge = document.createElement('span');
    seatsBadge.className = 'badge';
    seatsBadge.textContent = `${availableSeats} seats`;
    const locationBadge = document.createElement('span');
    locationBadge.className = 'badge';
    locationBadge.textContent = location;
    metaRow.append(seatsBadge, locationBadge);

    const footer = document.createElement('div');
    footer.className = 'event-card-footer';
    const status = document.createElement('p');
    status.className = 'event-copy';
    status.textContent = event.checkAvailability();

    const registerButton = document.createElement('button');
    registerButton.className = 'register-btn';
    registerButton.textContent = 'Register';
    registerButton.setAttribute('onclick', `registerUser('${event.id}', '${name}')`);

    footer.append(status, registerButton);
    card.append(cardTitle, descriptionBlock, metaRow, footer);
    eventList.appendChild(card);
  });

  $('.event-card').fadeIn(600);
  liveEventCount.textContent = events.length;
}

function registerUser(eventId, eventName) {
  try {
    const event = allEvents.find((entry) => entry.id === eventId);
    if (!event) throw new Error('Event not found.');
    if (event.availableSeats <= 0) throw new Error(`${event.name} is full.`);

    event.availableSeats--;
    const categoryCount = registrationTracker.increment(event.category);
    totalRegistrations.textContent = Object.values(registrationTracker.getAll()).reduce((sum, value) => sum + value, 0);
    showMessage(`${eventName} registration successful! ${categoryCount} total ${event.category} signups.`, 'success');

    displayEvents(filterEventsByCategory(filterCategory.value));
    updateSummary();
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

function filterEventsByCategory(category, callback = null) {
  const clone = [...allEvents];
  const filtered = category === 'all' ? clone : clone.filter((event) => event.category === category);
  if (typeof callback === 'function') callback(filtered);
  return filtered;
}

function applyCategoryFilter(category) {
  const filtered = filterEventsByCategory(category);
  displayEvents(filtered);
}

function quickSearch(event) {
  if (event.key === 'Enter') {
    const term = searchInput.value.trim().toLowerCase();
    const filtered = allEvents.filter((event) => event.name.toLowerCase().includes(term) || event.category.toLowerCase().includes(term));
    displayEvents(filtered);
  }
}

function showMessage(message, type = 'success') {
  submissionMessage.textContent = message;
  submissionMessage.style.color = type === 'error' ? '#ff8b8b' : '#7ef0bc';
}

function showLoading(isLoading) {
  loadingSpinner.classList.toggle('hidden', !isLoading);
}

async function loadEventsAsync() {
  showLoading(true);
  try {
    const response = await fetch(mockApiUrl);
    if (!response.ok) throw new Error('Network response was not okay.');
    const data = await response.json();
    allEvents = data.events.map((entry) => new Event(entry.name, entry.date, entry.category, entry.availableSeats, entry.location, entry.description));
    updateOptions();
    displayEvents(allEvents);
    updateSummary();
    showMessage('Async event sync complete.', 'success');
  } catch (error) {
    console.error('Failed to load events:', error);
    showMessage('Using fallback event data.', 'error');
    allEvents = [
      addEvent('Garden Harvest Workshop', 'June 12, 2026', 'workshop', 18, 'Cedar Park', 'Hands-on garden workshop for families.'),
      addEvent('Sunset Music Night', 'June 18, 2026', 'music', 32, 'Riverfront Stage', 'Local band showcase with food trucks.'),
      addEvent('Neighborhood Potluck', 'June 25, 2026', 'community', 14, 'Town Square', 'Bring a dish and connect with neighbors.'),
      addEvent('Bake & Learn', 'July 03, 2026', 'food', 22, 'Community Kitchen', 'Workshop on baking sourdough and pastries.')
    ];
    updateOptions();
    displayEvents(allEvents);
    updateSummary();
  } finally {
    showLoading(false);
  }
}

function loadEventsWithThen() {
  fetch(mockApiUrl)
    .then((response) => {
      if (!response.ok) throw new Error('Unable to load event feed.');
      return response.json();
    })
    .then((data) => {
      allEvents = data.events.map((entry) => new Event(entry.name, entry.date, entry.category, entry.availableSeats, entry.location, entry.description));
      updateOptions();
      displayEvents(allEvents);
      updateSummary();
    })
    .catch((error) => {
      console.error('Promise load error:', error);
      showMessage('Using fallback event data for demo.', 'error');
      allEvents = [
        addEvent('Garden Harvest Workshop', 'June 12, 2026', 'workshop', 18, 'Cedar Park', 'Hands-on garden workshop for families.'),
        addEvent('Sunset Music Night', 'June 18, 2026', 'music', 32, 'Riverfront Stage', 'Local band showcase with food trucks.'),
        addEvent('Neighborhood Potluck', 'June 25, 2026', 'community', 14, 'Town Square', 'Bring a dish and connect with neighbors.'),
        addEvent('Bake & Learn', 'July 03, 2026', 'food', 22, 'Community Kitchen', 'Workshop on baking sourdough and pastries.')
      ];
      updateOptions();
      displayEvents(allEvents);
      updateSummary();
    });
}

function updateOptions() {
  selectedEvent.innerHTML = '<option value="">Choose an event</option>';
  allEvents.forEach((event) => {
    const option = document.createElement('option');
    option.value = event.id;
    option.textContent = `${event.name} (${event.category})`;
    selectedEvent.appendChild(option);
  });
}

registrationForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(registrationForm);
  const userName = formData.get('userName')?.trim();
  const userEmail = formData.get('userEmail')?.trim();
  const eventId = formData.get('selectedEvent');

  document.querySelector('#userNameError').textContent = '';
  document.querySelector('#userEmailError').textContent = '';
  document.querySelector('#selectedEventError').textContent = '';

  try {
    if (!userName) throw new Error('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) throw new Error('Please enter a valid email.');
    if (!eventId) throw new Error('Please select an event.');

    const selected = allEvents.find((event) => event.id === eventId);
    if (!selected) throw new Error('Selected event is unavailable.');

    const payload = { userName, userEmail, eventId, eventName: selected.name };
    await new Promise((resolve) => setTimeout(resolve, 900));

    registerUser(eventId, userName);
    registrationForm.reset();
    showMessage(`Thanks ${userName}! Your registration for ${selected.name} was received.`, 'success');
  } catch (error) {
    showMessage(error.message, 'error');
    const target = error.message.includes('name') ? '#userNameError' : error.message.includes('email') ? '#userEmailError' : '#selectedEventError';
    document.querySelector(target).textContent = error.message;
  }
});

window.onload = () => {
  alert('The Community Portal is fully loaded!');
  loadEventsWithThen();
};

document.querySelector('#refreshBtn').addEventListener('click', loadEventsAsync);

loadEventsAsync();
