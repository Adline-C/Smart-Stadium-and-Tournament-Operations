/**
 * Header Component
 * Contains branding, language switcher, and accessibility control buttons.
 */

import { translationService } from '../services/translationService.js';

export function renderHeader(container, onBackToRoles, onLangChange, onRunTests) {
  // Clear previous header content safely
  container.textContent = '';

  const headerInner = document.createElement('div');
  headerInner.setAttribute('class', 'header-inner');

  // Branding Section
  const branding = document.createElement('div');
  branding.setAttribute('class', 'branding');
  
  const h1 = document.createElement('h1');
  const logoSpan = document.createElement('span');
  logoSpan.textContent = '⚽';
  h1.appendChild(logoSpan);
  
  const titleText = document.createTextNode(' ' + translationService.translate('app_title'));
  h1.appendChild(titleText);
  branding.appendChild(h1);
  
  const p = document.createElement('p');
  p.setAttribute('class', 'tagline');
  p.textContent = translationService.translate('tagline');
  branding.appendChild(p);
  
  headerInner.appendChild(branding);

  // Controls Section
  const controls = document.createElement('div');
  controls.setAttribute('class', 'controls');

  // Accessibility Controls Label (for screen readers)
  const settingsLabel = document.createElement('span');
  settingsLabel.setAttribute('class', 'sr-only');
  settingsLabel.textContent = 'Settings and accessibility controls';
  controls.appendChild(settingsLabel);

  // Language Dropdown
  const langSelect = document.createElement('select');
  langSelect.setAttribute('aria-label', translationService.translate('language'));
  langSelect.setAttribute('id', 'language-select');
  
  const languages = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' }
  ];
  
  languages.forEach(lang => {
    const option = document.createElement('option');
    option.value = lang.code;
    option.textContent = lang.label;
    if (translationService.getCurrentLanguage() === lang.code) {
      option.selected = true;
    }
    langSelect.appendChild(option);
  });
  
  langSelect.addEventListener('change', (e) => {
    onLangChange(e.target.value);
  });
  controls.appendChild(langSelect);

  // Contrast Switcher Button
  const contrastBtn = document.createElement('button');
  contrastBtn.setAttribute('id', 'contrast-toggle-btn');
  contrastBtn.setAttribute('aria-label', translationService.translate('accessibility_contrast'));
  contrastBtn.textContent = '🌓 ' + translationService.translate('accessibility_contrast');
  contrastBtn.addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
    const isHigh = document.body.classList.contains('high-contrast');
    contrastBtn.textContent = isHigh ? '🌓 ' + translationService.translate('accessibility_standard') : '🌓 ' + translationService.translate('accessibility_contrast');
  });
  controls.appendChild(contrastBtn);

  // Large Text Switcher Button
  const sizeBtn = document.createElement('button');
  sizeBtn.setAttribute('id', 'size-toggle-btn');
  sizeBtn.setAttribute('aria-label', translationService.translate('accessibility_large_text'));
  sizeBtn.textContent = '🔍 ' + translationService.translate('accessibility_large_text');
  sizeBtn.addEventListener('click', () => {
    document.body.classList.toggle('large-text');
  });
  controls.appendChild(sizeBtn);

  // Reduced Motion Switcher Button
  const motionBtn = document.createElement('button');
  motionBtn.setAttribute('id', 'motion-toggle-btn');
  motionBtn.setAttribute('aria-label', translationService.translate('reduced_motion'));
  motionBtn.textContent = '🎬 ' + translationService.translate('reduced_motion');
  motionBtn.addEventListener('click', () => {
    document.body.classList.toggle('reduced-motion-active');
  });
  controls.appendChild(motionBtn);

  // Back to Role selection (if in sub-dashboard)
  if (onBackToRoles) {
    const backBtn = document.createElement('button');
    backBtn.setAttribute('id', 'back-to-roles-btn');
    backBtn.setAttribute('class', 'primary');
    backBtn.textContent = '🔄 ' + translationService.translate('back_to_roles');
    backBtn.addEventListener('click', onBackToRoles);
    controls.appendChild(backBtn);
  }

  // Test Runner Button
  if (onRunTests) {
    const testBtn = document.createElement('button');
    testBtn.setAttribute('id', 'run-tests-btn');
    testBtn.setAttribute('style', 'background: var(--bg-tertiary); border-color: var(--success); color: var(--success); font-weight: 600;');
    testBtn.textContent = '🧪 Run Tests';
    testBtn.addEventListener('click', onRunTests);
    controls.appendChild(testBtn);
  }

  headerInner.appendChild(controls);
  container.appendChild(headerInner);
}
