/**
 * OrganizerDashboard Component
 * Tournament analytical overview with accessible SVG charts, data tables, and AI Executive Insights.
 */

import { translationService } from '../services/translationService.js';
import { geminiService } from '../services/geminiService.js';
import { businessLogic } from '../services/businessLogic.js';

export function renderOrganizerDashboard(container, incidentsLog) {
  container.textContent = '';

  const metrics = businessLogic.calculateOrganizerMetrics(incidentsLog);

  const mainGrid = document.createElement('div');
  mainGrid.setAttribute('class', 'grid');

  // Executive Insights Summary Banner
  const summaryCard = document.createElement('div');
  summaryCard.setAttribute('class', 'card');
  summaryCard.setAttribute('style', 'grid-column: 1 / -1; border-left: 5px solid var(--accent-color);');
  summaryCard.setAttribute('id', 'organizer-summary-card');

  const h3Summary = document.createElement('h3');
  h3Summary.setAttribute('class', 'card-title');
  h3Summary.textContent = '📊 ' + translationService.translate('executive_insights_title');
  summaryCard.appendChild(h3Summary);

  const summaryText = document.createElement('div');
  summaryText.setAttribute('id', 'ai-organizer-summary-result');
  summaryText.setAttribute('aria-live', 'polite');
  summaryText.setAttribute('style', 'margin-top: 10px; font-weight: 500; line-height: 1.7;');
  
  // Prompt the initial report
  summaryText.textContent = geminiService.generateOrganizerSummary(metrics, translationService.getCurrentLanguage());
  summaryCard.appendChild(summaryText);

  const updateReportBtn = document.createElement('button');
  updateReportBtn.setAttribute('style', 'margin-top: 15px;');
  updateReportBtn.textContent = '🔄 ' + translationService.translate('generate_insights_btn');
  updateReportBtn.addEventListener('click', () => {
    const freshMetrics = businessLogic.calculateOrganizerMetrics(incidentsLog);
    summaryText.textContent = geminiService.generateOrganizerSummary(freshMetrics, translationService.getCurrentLanguage());
  });
  summaryCard.appendChild(updateReportBtn);

  mainGrid.appendChild(summaryCard);

  // Key KPI Cards Grid
  const kpiGrid = [
    { title: translationService.translate('metric_total_fans'), val: metrics.totalOccupancy.toLocaleString(), icon: '👥' },
    { title: translationService.translate('metric_active_volunteers'), val: metrics.activeVolunteers.toString(), icon: '🏃' },
    { title: translationService.translate('metric_carbon_saved'), val: metrics.totalCO2Saved.toFixed(1) + ' kg', icon: '🌲' },
    { title: translationService.translate('metric_incidents_logged'), val: metrics.incidentsCount.toString(), icon: '⚠️' }
  ];

  kpiGrid.forEach(kpi => {
    const kpiCard = document.createElement('div');
    kpiCard.setAttribute('class', 'card');
    
    const title = document.createElement('h4');
    title.setAttribute('class', 'card-title');
    title.textContent = `${kpi.icon} ${kpi.title}`;
    kpiCard.appendChild(title);

    const valP = document.createElement('p');
    valP.setAttribute('style', 'font-size: 2rem; font-weight: 800; color: var(--accent-color); margin-top: 10px;');
    valP.textContent = kpi.val;
    kpiCard.appendChild(valP);

    mainGrid.appendChild(kpiCard);
  });

  // Chart Section: Accessible SVG Graph
  const chartCard = document.createElement('div');
  chartCard.setAttribute('class', 'card');
  chartCard.setAttribute('style', 'grid-column: 1 / -1;');
  chartCard.setAttribute('id', 'organizer-chart-card');

  const h3Chart = document.createElement('h3');
  h3Chart.setAttribute('class', 'card-title');
  h3Chart.textContent = '📈 Live Resource & Sustainability Trends';
  chartCard.appendChild(h3Chart);

  const chartFlex = document.createElement('div');
  chartFlex.setAttribute('class', 'grid');
  chartFlex.setAttribute('style', 'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); margin-top: 15px;');

  // SVG representation
  const svgContainer = document.createElement('div');
  svgContainer.setAttribute('class', 'chart-container-svg');
  
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '280');
  svg.setAttribute('height', '180');
  svg.setAttribute('viewBox', '0 0 280 180');
  svg.setAttribute('aria-hidden', 'true'); // Hidden from screen readers in favor of the fallback table below

  // Simple clean bar chart showing Energy (4120 kW), Waste (8240 kg), CO2 Saved (12450 kg)
  const barData = [
    { label: 'Energy', val: metrics.energyLoadKw / 50, color: 'var(--danger)' },
    { label: 'Waste', val: metrics.waterDivertedKg / 50, color: 'var(--accent-blue)' },
    { label: 'CO2 Saved', val: metrics.totalCO2Saved / 80, color: 'var(--success)' }
  ];

  barData.forEach((bar, index) => {
    const xPos = 40 + index * 80;
    const rectHeight = Math.min(130, bar.val);
    const yPos = 140 - rectHeight;

    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', xPos.toString());
    rect.setAttribute('y', yPos.toString());
    rect.setAttribute('width', '40');
    rect.setAttribute('height', rectHeight.toString());
    rect.setAttribute('fill', bar.color);
    svg.appendChild(rect);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', (xPos + 20).toString());
    text.setAttribute('y', '160');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', '#ffffff');
    text.setAttribute('font-size', '10px');
    text.textContent = bar.label;
    svg.appendChild(text);
  });

  svgContainer.appendChild(svg);
  chartFlex.appendChild(svgContainer);

  // Tabular Accessible Table (WCAG AA Requirement)
  const tableContainer = document.createElement('div');
  
  const tableTitle = document.createElement('h4');
  tableTitle.textContent = 'Resource Metrics Table Summary';
  tableContainer.appendChild(tableTitle);

  const table = document.createElement('table');
  table.setAttribute('style', 'width: 100%; margin-top: 10px; border-collapse: collapse;');
  table.setAttribute('aria-label', 'Resource metrics breakdown');
  
  const thead = document.createElement('thead');
  const trh = document.createElement('tr');
  const th1 = document.createElement('th'); th1.textContent = 'Metric Name'; th1.setAttribute('style', 'text-align: left; padding: 8px; border-bottom: 2px solid var(--border-color);');
  const th2 = document.createElement('th'); th2.textContent = 'Current Value'; th2.setAttribute('style', 'text-align: right; padding: 8px; border-bottom: 2px solid var(--border-color);');
  trh.appendChild(th1);
  trh.appendChild(th2);
  thead.appendChild(trh);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  const rows = [
    { name: 'Grid Energy Load', val: `${metrics.energyLoadKw} kW` },
    { name: 'Waste Diverted', val: `${metrics.waterDivertedKg} kg` },
    { name: 'Carbon Emissions Saved', val: `${metrics.totalCO2Saved.toFixed(1)} kg` }
  ];

  rows.forEach(r => {
    const tr = document.createElement('tr');
    const td1 = document.createElement('td'); td1.textContent = r.name; td1.setAttribute('style', 'padding: 8px; border-bottom: 1px solid var(--border-color);');
    const td2 = document.createElement('td'); td2.textContent = r.val; td2.setAttribute('style', 'text-align: right; padding: 8px; border-bottom: 1px solid var(--border-color);');
    tr.appendChild(td1);
    tr.appendChild(td2);
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  tableContainer.appendChild(table);
  chartFlex.appendChild(tableContainer);

  chartCard.appendChild(chartFlex);
  mainGrid.appendChild(chartCard);

  container.appendChild(mainGrid);
}
export default renderOrganizerDashboard;
