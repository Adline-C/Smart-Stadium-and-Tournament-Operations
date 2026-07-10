/**
 * StaffDashboard Component
 * Live monitoring console with operational states and AI diagnostic triggers.
 */

import { translationService } from '../services/translationService.js';
import { geminiService } from '../services/geminiService.js';
import { businessLogic } from '../services/businessLogic.js';

export function renderStaffDashboard(container, staffState, onUpdateStaffState) {
  container.textContent = '';

  const mainGrid = document.createElement('div');
  mainGrid.setAttribute('class', 'grid');

  // Diagnostic Report Header/Banner Card
  const diagCard = document.createElement('div');
  diagCard.setAttribute('class', 'card');
  diagCard.setAttribute('style', 'grid-column: 1 / -1; border-left: 5px solid var(--accent-blue);');
  diagCard.setAttribute('id', 'staff-diagnostic-card');

  const h3Diag = document.createElement('h3');
  h3Diag.setAttribute('class', 'card-title');
  h3Diag.textContent = '⚙️ AI Operations Copilot - Systems Health';
  diagCard.appendChild(h3Diag);

  const diagText = document.createElement('div');
  diagText.setAttribute('id', 'ai-diagnostic-result');
  diagText.setAttribute('aria-live', 'polite');
  diagText.setAttribute('style', 'margin-top: 10px; font-weight: 500;');
  
  // Initial load summary
  diagText.textContent = geminiService.generateStaffDiagnostic(staffState, translationService.getCurrentLanguage());
  diagCard.appendChild(diagText);

  const triggerDiagBtn = document.createElement('button');
  triggerDiagBtn.setAttribute('style', 'margin-top: 15px;');
  triggerDiagBtn.textContent = '⚡ Recalculate Live AI Diagnostic';
  triggerDiagBtn.addEventListener('click', () => {
    diagText.textContent = geminiService.generateStaffDiagnostic(staffState, translationService.getCurrentLanguage());
  });
  diagCard.appendChild(triggerDiagBtn);

  mainGrid.appendChild(diagCard);

  // Card 1: Gate Operations Monitor
  const gateCard = document.createElement('div');
  gateCard.setAttribute('class', 'card');
  gateCard.setAttribute('id', 'staff-gate-card');
  
  const h4Gate = document.createElement('h4');
  h4Gate.setAttribute('class', 'card-title');
  h4Gate.textContent = '🚪 Gate Entrance D Flow Control';
  gateCard.appendChild(h4Gate);

  const gateDesc = document.createElement('p');
  gateDesc.textContent = `Status: `;
  const gateBadge = document.createElement('span');
  gateBadge.setAttribute('class', staffState.gateDStatus === 'Red' ? 'badge badge-red' : 'badge badge-green');
  gateBadge.textContent = staffState.gateDStatus === 'Red' ? 'Heavy Congestion' : 'Normal';
  gateDesc.appendChild(gateBadge);
  gateCard.appendChild(gateDesc);

  const gateWait = document.createElement('p');
  gateWait.setAttribute('style', 'margin-top: 5px; color: var(--text-secondary);');
  gateWait.textContent = `Current Wait Time: ${staffState.gateDWait} minutes`;
  gateCard.appendChild(gateWait);

  const toggleGateBtn = document.createElement('button');
  toggleGateBtn.setAttribute('style', 'margin-top: 15px; width: 100%;');
  toggleGateBtn.textContent = 'Simulate Gate D Surge (Toggle)';
  toggleGateBtn.addEventListener('click', () => {
    const nextStatus = staffState.gateDStatus === 'Red' ? 'Green' : 'Red';
    const nextWait = nextStatus === 'Red' ? 45 : 5;
    onUpdateStaffState({ gateDStatus: nextStatus, gateDWait: nextWait });
  });
  gateCard.appendChild(toggleGateBtn);
  mainGrid.appendChild(gateCard);

  // Card 2: Restroom Health Control
  const restroomCard = document.createElement('div');
  restroomCard.setAttribute('class', 'card');
  restroomCard.setAttribute('id', 'staff-restroom-card');

  const h4Rest = document.createElement('h4');
  h4Rest.setAttribute('class', 'card-title');
  h4Rest.textContent = '🚽 Restroom Zone 4 Status';
  restroomCard.appendChild(h4Rest);

  const restroomDesc = document.createElement('p');
  restroomDesc.textContent = `Operational Status: `;
  const restBadge = document.createElement('span');
  restBadge.setAttribute('class', staffState.restroom4Status === 'Maintenance' ? 'badge badge-red' : 'badge badge-green');
  restBadge.textContent = staffState.restroom4Status;
  restroomDesc.appendChild(restBadge);
  restroomCard.appendChild(restroomDesc);

  const restroomNote = document.createElement('p');
  restroomNote.setAttribute('style', 'margin-top: 5px; color: var(--text-secondary);');
  restroomNote.textContent = staffState.restroom4Status === 'Maintenance' ? 'Alert: Technicians dispatched.' : 'Status: Operations fully nominal.';
  restroomCard.appendChild(restroomNote);

  const toggleRestBtn = document.createElement('button');
  toggleRestBtn.setAttribute('style', 'margin-top: 15px; width: 100%;');
  toggleRestBtn.textContent = 'Toggle Restroom maintenance';
  toggleRestBtn.addEventListener('click', () => {
    const nextStatus = staffState.restroom4Status === 'Maintenance' ? 'Available' : 'Maintenance';
    onUpdateStaffState({ restroom4Status: nextStatus });
  });
  restroomCard.appendChild(toggleRestBtn);
  mainGrid.appendChild(restroomCard);

  // Card 3: Parking utilization stats
  const parkingCard = document.createElement('div');
  parkingCard.setAttribute('class', 'card');
  parkingCard.setAttribute('id', 'staff-parking-card');

  const h4Park = document.createElement('h4');
  h4Park.setAttribute('class', 'card-title');
  h4Park.textContent = '🅿️ Parking Utilization';
  parkingCard.appendChild(h4Park);

  const parkFill = document.createElement('p');
  parkFill.textContent = 'Lot Blue (West) is occupied at 95%';
  parkingCard.appendChild(parkFill);

  const parkRec = document.createElement('p');
  parkRec.setAttribute('style', 'margin-top: 10px; color: var(--accent-color); font-weight: 600;');
  parkRec.textContent = '⚠️ Action: Redirect incoming cars to Lot Green.';
  parkingCard.appendChild(parkRec);

  mainGrid.appendChild(parkingCard);

  // Card 4: Safety Broadcast alerts
  const alertCard = document.createElement('div');
  alertCard.setAttribute('class', 'card');
  alertCard.setAttribute('id', 'staff-alerts-card');

  const h4Alert = document.createElement('h4');
  h4Alert.setAttribute('class', 'card-title');
  h4Alert.textContent = '📢 Broadcast Notification';
  alertCard.appendChild(h4Alert);

  const broadcastMsg = document.createElement('p');
  broadcastMsg.textContent = 'Broadcasting active instructions to all volunteer handsets.';
  alertCard.appendChild(broadcastMsg);

  const broadcastBtn = document.createElement('button');
  broadcastBtn.setAttribute('style', 'margin-top: 15px; width: 100%;');
  broadcastBtn.textContent = 'Send Live Congestion Reminder';
  broadcastBtn.addEventListener('click', () => {
    alert('Broadcast sent: "All Volunteers near Gate D, please assist with flow redirection."');
  });
  alertCard.appendChild(broadcastBtn);

  mainGrid.appendChild(alertCard);

  container.appendChild(mainGrid);
}
export default renderStaffDashboard;
