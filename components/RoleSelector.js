/**
 * RoleSelector Component
 * Initial user landing page to choose role and set session context.
 */

import { translationService } from '../services/translationService.js';

export function renderRoleSelector(container, onRoleSelected) {
  container.textContent = '';

  const mainSection = document.createElement('section');
  mainSection.setAttribute('aria-labelledby', 'role-heading');
  
  const h2 = document.createElement('h2');
  h2.setAttribute('id', 'role-heading');
  h2.setAttribute('class', 'sr-only');
  h2.textContent = translationService.translate('select_role');
  mainSection.appendChild(h2);

  const titleText = document.createElement('h3');
  titleText.setAttribute('style', 'text-align: center; margin-top: 40px; font-size: 1.8rem;');
  titleText.textContent = translationService.translate('select_role');
  mainSection.appendChild(titleText);

  const roleGrid = document.createElement('div');
  roleGrid.setAttribute('class', 'role-grid');

  const roles = [
    { id: 'fan', title: translationService.translate('role_fan'), icon: '🎟️', description: 'Access match day assistance, smart navigation, and transport suggestions.' },
    { id: 'volunteer', title: translationService.translate('role_volunteer'), icon: '🤝', description: 'Official SOP guidelines, medical assistance companion, and live logging.' },
    { id: 'staff', title: translationService.translate('role_staff'), icon: '🛡️', description: 'Monitor gates, restroom queue status, parking occupancy, and request AI diagnostics.' },
    { id: 'organizer', title: translationService.translate('role_organizer'), icon: '📊', description: 'Executive analytics summaries, energy metrics, and crowd distribution reports.' }
  ];

  roles.forEach(role => {
    const card = document.createElement('div');
    card.setAttribute('class', 'card role-card');
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${role.title}. ${role.description}`);
    card.setAttribute('id', `role-select-${role.id}`);

    const iconDiv = document.createElement('div');
    iconDiv.setAttribute('class', 'role-icon');
    iconDiv.setAttribute('aria-hidden', 'true');
    iconDiv.textContent = role.icon;
    card.appendChild(iconDiv);

    const cardTitle = document.createElement('h4');
    cardTitle.setAttribute('class', 'card-title');
    cardTitle.setAttribute('style', 'justify-content: center;');
    cardTitle.textContent = role.title;
    card.appendChild(cardTitle);

    const desc = document.createElement('p');
    desc.setAttribute('style', 'color: var(--text-secondary); margin-top: 10px;');
    desc.textContent = role.description;
    card.appendChild(desc);

    // Event listener helper
    const triggerSelection = () => {
      onRoleSelected(role.id);
    };

    card.addEventListener('click', triggerSelection);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerSelection();
      }
    });

    roleGrid.appendChild(card);
  });

  mainSection.appendChild(roleGrid);
  container.appendChild(mainSection);
}
export default renderRoleSelector;
