/**
 * VolunteerDashboard Component
 * AI SOP Copilot, live incident log, checklist guide.
 */

import { translationService } from '../services/translationService.js';
import { businessLogic } from '../services/businessLogic.js';

export function renderVolunteerDashboard(container, incidentsLog, onAddIncident, onResolveIncident) {
  container.textContent = '';

  const grid = document.createElement('div');
  grid.setAttribute('class', 'grid');

  // Left Card - AI SOP Copilot
  const sopCard = document.createElement('div');
  sopCard.setAttribute('class', 'card');
  sopCard.setAttribute('id', 'volunteer-sop-card');

  const h3Sop = document.createElement('h3');
  h3Sop.setAttribute('class', 'card-title');
  h3Sop.textContent = '🤝 ' + translationService.translate('volunteer_welcome');
  sopCard.appendChild(h3Sop);

  const searchGroup = document.createElement('div');
  searchGroup.setAttribute('class', 'chat-input-area');
  
  const searchInput = document.createElement('input');
  searchInput.setAttribute('type', 'text');
  searchInput.setAttribute('id', 'volunteer-sop-input');
  searchInput.setAttribute('placeholder', translationService.translate('search_sop_placeholder'));
  searchInput.setAttribute('aria-label', translationService.translate('search_sop_placeholder'));
  searchGroup.appendChild(searchInput);

  const searchBtn = document.createElement('button');
  searchBtn.setAttribute('id', 'volunteer-sop-btn');
  searchBtn.setAttribute('class', 'primary');
  searchBtn.textContent = translationService.translate('search_sop_btn');
  searchGroup.appendChild(searchBtn);
  
  sopCard.appendChild(searchGroup);

  // SOP Output display area
  const sopOutput = document.createElement('div');
  sopOutput.setAttribute('id', 'volunteer-sop-output');
  sopOutput.setAttribute('aria-live', 'polite');
  sopOutput.setAttribute('style', 'margin-top: 15px; padding: 15px; border-radius: 8px; background: rgba(255,255,255,0.05); min-height: 100px;');
  
  const initialText = document.createElement('p');
  initialText.setAttribute('style', 'color: var(--text-secondary); text-align: center; margin-top: 20px;');
  initialText.textContent = 'Enter keywords (e.g. wheelchair, medical, lost child, evac) to retrieve strict official procedures.';
  sopOutput.appendChild(initialText);

  sopCard.appendChild(sopOutput);
  grid.appendChild(sopCard);

  // Right Card - Incident Tracker Form
  const incidentCard = document.createElement('div');
  incidentCard.setAttribute('class', 'card');
  incidentCard.setAttribute('id', 'volunteer-incident-card');

  const h3Inc = document.createElement('h3');
  h3Inc.setAttribute('class', 'card-title');
  h3Inc.textContent = '📝 ' + translationService.translate('active_incident_report');
  incidentCard.appendChild(h3Inc);

  const form = document.createElement('form');
  form.setAttribute('id', 'incident-report-form');
  
  // Incident Type
  const groupType = document.createElement('div');
  groupType.setAttribute('class', 'form-group');
  const labelType = document.createElement('label');
  labelType.setAttribute('for', 'incident-type-select');
  labelType.textContent = translationService.translate('incident_type');
  groupType.appendChild(labelType);
  
  const selectType = document.createElement('select');
  selectType.setAttribute('id', 'incident-type-select');
  const types = ['Wheelchair assistance', 'Lost Child / Separated', 'Medical Assistance', 'Facility Damage', 'Crowd Congestion'];
  types.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    selectType.appendChild(opt);
  });
  groupType.appendChild(selectType);
  form.appendChild(groupType);

  // Location
  const groupLoc = document.createElement('div');
  groupLoc.setAttribute('class', 'form-group');
  const labelLoc = document.createElement('label');
  labelLoc.setAttribute('for', 'incident-location-input');
  labelLoc.textContent = translationService.translate('incident_location');
  groupLoc.appendChild(labelLoc);
  
  const inputLoc = document.createElement('input');
  inputLoc.setAttribute('type', 'text');
  inputLoc.setAttribute('id', 'incident-location-input');
  inputLoc.setAttribute('required', 'true');
  groupLoc.appendChild(inputLoc);
  form.appendChild(groupLoc);

  // Details
  const groupDet = document.createElement('div');
  groupDet.setAttribute('class', 'form-group');
  const labelDet = document.createElement('label');
  labelDet.setAttribute('for', 'incident-details-input');
  labelDet.textContent = translationService.translate('incident_details');
  groupDet.appendChild(labelDet);
  
  const textDetails = document.createElement('textarea');
  textDetails.setAttribute('id', 'incident-details-input');
  textDetails.setAttribute('rows', '3');
  groupDet.appendChild(textDetails);
  form.appendChild(groupDet);

  const submitBtn = document.createElement('button');
  submitBtn.setAttribute('type', 'submit');
  submitBtn.setAttribute('class', 'primary');
  submitBtn.setAttribute('style', 'width: 100%;');
  submitBtn.textContent = translationService.translate('incident_submit');
  form.appendChild(submitBtn);

  incidentCard.appendChild(form);
  grid.appendChild(incidentCard);

  // Log List Card (Full Width)
  const logCard = document.createElement('div');
  logCard.setAttribute('class', 'card');
  logCard.setAttribute('style', 'grid-column: 1 / -1;');
  logCard.setAttribute('id', 'volunteer-log-card');

  const h3Log = document.createElement('h3');
  h3Log.setAttribute('class', 'card-title');
  h3Log.textContent = '📋 ' + translationService.translate('reported_incidents_list');
  logCard.appendChild(h3Log);

  const logList = document.createElement('div');
  logList.setAttribute('id', 'reported-incidents-log');
  logCard.appendChild(logList);
  
  grid.appendChild(logCard);
  container.appendChild(grid);

  // Renders the live incidents feed
  const renderIncidentsLog = () => {
    logList.textContent = '';
    if (incidentsLog.length === 0) {
      const p = document.createElement('p');
      p.setAttribute('style', 'color: var(--text-secondary); text-align: center; padding: 20px;');
      p.textContent = 'No incident reports logged in this session.';
      logList.appendChild(p);
      return;
    }

    incidentsLog.forEach((inc) => {
      const item = document.createElement('div');
      item.setAttribute('style', 'display: flex; justify-content: space-between; align-items: center; padding: 12px; background: rgba(255,255,255,0.05); border-radius: 8px; margin-top: 10px;');
      
      const details = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = `${inc.type} @ ${inc.location}`;
      details.appendChild(title);
      
      const time = document.createElement('p');
      time.setAttribute('style', 'font-size: 0.8rem; color: var(--text-secondary);');
      time.textContent = `Reported: ${inc.timestamp} | Details: ${inc.details || 'None'}`;
      details.appendChild(time);
      
      item.appendChild(details);

      const actionArea = document.createElement('div');
      actionArea.setAttribute('style', 'display: flex; align-items: center; gap: 10px;');

      const statusBadge = document.createElement('span');
      if (inc.status === 'Resolved') {
        statusBadge.setAttribute('class', 'badge badge-green');
        statusBadge.textContent = translationService.translate('incident_status_resolved');
        actionArea.appendChild(statusBadge);
      } else {
        statusBadge.setAttribute('class', 'badge badge-yellow');
        statusBadge.textContent = translationService.translate('incident_status_pending');
        actionArea.appendChild(statusBadge);

        // Resolve Button
        const resolveBtn = document.createElement('button');
        resolveBtn.textContent = 'Mark Resolved';
        resolveBtn.addEventListener('click', () => {
          onResolveIncident(inc.id);
          renderIncidentsLog();
        });
        actionArea.appendChild(resolveBtn);
      }

      item.appendChild(actionArea);
      logList.appendChild(item);
    });
  };

  // Perform SOP search
  const performSearch = () => {
    const rawVal = searchInput.value;
    if (!businessLogic.isValidInput(rawVal)) {
      sopOutput.textContent = '';
      const p = document.createElement('p');
      p.setAttribute('style', 'color: var(--danger); font-weight: 600;');
      p.textContent = translationService.translate('input_invalid');
      sopOutput.appendChild(p);
      return;
    }

    const sop = businessLogic.findSopByQuery(rawVal);
    sopOutput.textContent = '';

    if (!sop) {
      const p = document.createElement('p');
      p.setAttribute('style', 'color: var(--text-secondary); text-align: center; padding: 20px;');
      p.textContent = translationService.translate('no_sop_found');
      sopOutput.appendChild(p);
      return;
    }

    const h4 = document.createElement('h4');
    h4.textContent = sop.title;
    sopOutput.appendChild(h4);

    const stepsTitle = document.createElement('p');
    stepsTitle.setAttribute('style', 'font-weight: 600; margin-top: 10px;');
    stepsTitle.textContent = translationService.translate('sop_steps_title');
    sopOutput.appendChild(stepsTitle);

    const ol = document.createElement('ol');
    ol.setAttribute('style', 'margin-left: 20px; margin-top: 5px;');
    sop.steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      ol.appendChild(li);
    });
    sopOutput.appendChild(ol);

    const escTitle = document.createElement('p');
    escTitle.setAttribute('style', 'font-weight: 600; margin-top: 10px; color: var(--warning);');
    escTitle.textContent = translationService.translate('escalation_procedure');
    sopOutput.appendChild(escTitle);

    const escP = document.createElement('p');
    escP.setAttribute('style', 'font-size: 0.9rem; margin-top: 2px;');
    escP.textContent = sop.escalation;
    sopOutput.appendChild(escP);
  };

  // Event handlers
  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      performSearch();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = selectType.value;
    const location = inputLoc.value;
    const details = textDetails.value;

    if (!businessLogic.isValidInput(location) || !businessLogic.isValidInput(details)) {
      alert(translationService.translate('input_invalid'));
      return;
    }

    onAddIncident({
      id: 'inc-' + Date.now(),
      type,
      location,
      details,
      timestamp: new Date().toLocaleTimeString(),
      status: 'Pending'
    });

    inputLoc.value = '';
    textDetails.value = '';
    renderIncidentsLog();
  });

  renderIncidentsLog();
}
export default renderVolunteerDashboard;
