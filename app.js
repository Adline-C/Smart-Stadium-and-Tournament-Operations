import { translationService } from './services/translationService.js';
import { renderHeader } from './components/Header.js';
import { renderRoleSelector } from './components/RoleSelector.js';

// Global state variables
let currentRole = null; // 'fan' | 'volunteer' | 'staff' | 'organizer' | null (role selection)
let showingTests = false;

// Cached DOM elements
let cachedHeaderContainer = null;
let cachedMountPoint = null;
let cachedAnnouncer = null;

// Incidents list stored in memory for volunteer tracking
const incidentsLog = [];

// Staff live parameters state
let staffState = {
  gateDStatus: 'Red',
  gateDWait: 45,
  restroom4Status: 'Maintenance'
};

/**
 * Screen Reader ARIA Live announcer helper.
 * @param {string} text 
 */
function announceToAccessibility(text) {
  if (!cachedAnnouncer) {
    cachedAnnouncer = document.getElementById('accessibility-announcer');
  }
  if (cachedAnnouncer) {
    cachedAnnouncer.textContent = text;
  }
}

/**
 * Renders the test suite execution report.
 * @param {HTMLElement} mountPoint 
 * @param {object} results 
 */
function renderTestReport(mountPoint, results) {
  mountPoint.textContent = '';
  
  const card = document.createElement('div');
  card.setAttribute('class', 'card');
  card.setAttribute('id', 'test-results-report');

  const title = document.createElement('h3');
  title.setAttribute('class', 'card-title');
  title.textContent = '🧪 StadiumPulse AI Test Suite Results';
  card.appendChild(title);

  // Summary Box
  const summaryBox = document.createElement('div');
  summaryBox.setAttribute('style', 'display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 15px; margin-top: 15px; padding: 15px; background: rgba(0,0,0,0.2); border-radius: 8px;');
  
  const makeSummaryField = (lbl, val, color) => {
    const div = document.createElement('div');
    div.setAttribute('style', 'text-align: center;');
    const p1 = document.createElement('p'); p1.setAttribute('style', 'color: var(--text-secondary); font-size: 0.85rem;'); p1.textContent = lbl;
    const p2 = document.createElement('p'); p2.setAttribute('style', `font-size: 1.8rem; font-weight: 800; color: ${color};`); p2.textContent = val;
    div.appendChild(p1);
    div.appendChild(p2);
    return div;
  };

  summaryBox.appendChild(makeSummaryField('Total Tests', results.total.toString(), 'var(--text-primary)'));
  summaryBox.appendChild(makeSummaryField('Passed', results.passed.toString(), 'var(--success)'));
  summaryBox.appendChild(makeSummaryField('Failed', results.failed.toString(), results.failed > 0 ? 'var(--danger)' : 'var(--text-secondary)'));
  summaryBox.appendChild(makeSummaryField('Pass Percentage', `${results.percentage}%`, 'var(--accent-color)'));

  card.appendChild(summaryBox);

  // List of test details
  const listTitle = document.createElement('h4');
  listTitle.setAttribute('style', 'margin-top: 25px; margin-bottom: 10px;');
  listTitle.textContent = 'Detailed Test Logs:';
  card.appendChild(listTitle);

  const list = document.createElement('ul');
  list.setAttribute('style', 'list-style: none; max-height: 400px; overflow-y: auto; padding: 10px; border: 1px solid var(--border-color); border-radius: 8px; background: rgba(0,0,0,0.1);');
  
  results.results.forEach(res => {
    const li = document.createElement('li');
    li.setAttribute('style', 'padding: 8px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between;');
    
    const name = document.createElement('span');
    name.textContent = res.name;
    li.appendChild(name);

    const status = document.createElement('span');
    if (res.passed) {
      status.setAttribute('style', 'color: var(--success); font-weight: 600;');
      status.textContent = '✓ PASS';
    } else {
      status.setAttribute('style', 'color: var(--danger); font-weight: 600;');
      status.textContent = `✗ FAIL: ${res.error}`;
    }
    li.appendChild(status);
    list.appendChild(li);
  });

  card.appendChild(list);
  mountPoint.appendChild(card);
}

/**
 * App rendering orchestration.
 * Instantiates the appropriate components based on the active role state.
 */
async function renderApp() {
  if (!cachedHeaderContainer) {
    cachedHeaderContainer = document.getElementById('app-header');
  }
  if (!cachedMountPoint) {
    cachedMountPoint = document.getElementById('dashboard-mount');
  }

  // Callback to return to role selection panel
  const handleBackToRoles = (currentRole || showingTests) ? () => {
    currentRole = null;
    showingTests = false;
    announceToAccessibility("Returned to main menu. Please choose a role.");
    renderApp();
  } : null;

  // Language Change callback
  const handleLangChange = (lang) => {
    translationService.setLanguage(lang);
    announceToAccessibility(`Language updated to ${lang === 'en' ? 'English' : lang === 'es' ? 'Spanish' : 'French'}`);
    renderApp();
  };

  // Run Tests callback
  const handleRunTests = async () => {
    showingTests = true;
    currentRole = null;
    announceToAccessibility("Executing automated test suite...");
    renderApp();

    const { runAllTests } = await import('./tests/testSuite.js');
    const results = await runAllTests();
    
    renderTestReport(cachedMountPoint, results);
    announceToAccessibility(`Tests completed. Pass rate is ${results.percentage} percent.`);
  };

  // 1. Draw Header
  renderHeader(cachedHeaderContainer, handleBackToRoles, handleLangChange, handleRunTests);

  // 2. Draw active view
  if (showingTests) {
    return;
  }

  if (!currentRole) {
    renderRoleSelector(cachedMountPoint, (selectedRole) => {
      currentRole = selectedRole;
      announceToAccessibility(`Navigated to ${selectedRole} dashboard.`);
      renderApp();
    });
  } else if (currentRole === 'fan') {
    const { renderFanDashboard } = await import('./components/FanDashboard.js');
    renderFanDashboard(cachedMountPoint);
  } else if (currentRole === 'volunteer') {
    const { renderVolunteerDashboard } = await import('./components/VolunteerDashboard.js');
    renderVolunteerDashboard(
      cachedMountPoint,
      incidentsLog,
      (newIncident) => {
        incidentsLog.push(newIncident);
        announceToAccessibility(`Incident registered successfully: ${newIncident.type}`);
      },
      (incidentId) => {
        const item = incidentsLog.find(i => i.id === incidentId);
        if (item) {
          item.status = 'Resolved';
          announceToAccessibility(`Incident resolved: ${item.type}`);
        }
      }
    );
  } else if (currentRole === 'staff') {
    const { renderStaffDashboard } = await import('./components/StaffDashboard.js');
    renderStaffDashboard(
      cachedMountPoint,
      staffState,
      (updatedStateProps) => {
        staffState = { ...staffState, ...updatedStateProps };
        announceToAccessibility("Operational metrics updated.");
        renderApp();
      }
    );
  } else if (currentRole === 'organizer') {
    const { renderOrganizerDashboard } = await import('./components/OrganizerDashboard.js');
    renderOrganizerDashboard(cachedMountPoint, incidentsLog);
  }
}

// Initial application launch
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});
