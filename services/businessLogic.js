/**
 * StadiumPulse AI - Deterministic Business Logic Service
 * Computes routing, environmental impact, wait-times, and matches SOPs.
 */

import { STADIUM_DATA } from '../data/stadiumData.js';

// Cache static lookup references to prevent redundant searches
const CAR_TRANSIT_OPTION = STADIUM_DATA.transitOptions.find(t => t.id === 'car');

export const businessLogic = {
  /**
   * Safe inputs validator (prevents script injection, restricts character sets)
   * @param {string} text 
   * @returns {boolean}
   */
  isValidInput(text) {
    if (typeof text !== 'string') return false;
    // Disallow HTML tags or script injection markers
    const scriptRegex = /[<>&"']/i;
    return !scriptRegex.test(text);
  },

  /**
   * Escape utility to sanitize text content rendered to DOM
   * @param {string} text 
   * @returns {string}
   */
  escapeHTML(text) {
    if (!text) return '';
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  },

  /**
   * Computes carbon emissions savings compared to a private car travel option.
   * @param {string} transitId 
   * @returns {{emissions: number, savings: number}}
   */
  calculateSustainabilityImpact(transitId) {
    const transit = STADIUM_DATA.transitOptions.find(t => t.id === transitId);
    if (!transit) {
      return { emissions: 0, savings: 0 };
    }
    const emissions = transit.carbonEmissionsKg;
    const savings = Math.max(0, (CAR_TRANSIT_OPTION ? CAR_TRANSIT_OPTION.carbonEmissionsKg : 2.40) - emissions);
    return {
      emissions: parseFloat(emissions.toFixed(2)),
      savings: parseFloat(savings.toFixed(2))
    };
  },

  /**
   * Filters and returns transit routes based on accessibility toggles.
   * @param {boolean} accessibleOnly 
   * @returns {Array}
   */
  getTransitOptions(accessibleOnly) {
    if (accessibleOnly) {
      return STADIUM_DATA.transitOptions.filter(t => t.isAccessible === true);
    }
    return STADIUM_DATA.transitOptions;
  },

  /**
   * Retrieves recommended gate and restrooms based on current load factors.
   * @returns {{bestGate: object, nearestRestrooms: Array}}
   */
  getRecommendedFacilities() {
    // Best gate: lowest wait time & status Open
    const sortedGates = [...STADIUM_DATA.gates]
      .filter(g => g.status === 'Open')
      .sort((a, b) => a.waitTimeMinutes - b.waitTimeMinutes);
    
    // Restrooms sorted by wait time
    const sortedRestrooms = [...STADIUM_DATA.restrooms]
      .filter(r => r.status !== 'Maintenance')
      .sort((a, b) => a.waitTimeMinutes - b.waitTimeMinutes);

    return {
      bestGate: sortedGates[0] || STADIUM_DATA.gates[0],
      nearestRestrooms: sortedRestrooms
    };
  },

  /**
   * Matches keywords to Standard Operating Procedures (SOPs).
   * Strict matching without LLM guesswork.
   * @param {string} query 
   * @returns {object|null}
   */
  findSopByQuery(query) {
    if (!query) return null;
    const cleanQuery = query.toLowerCase().trim();

    if (cleanQuery.includes('wheelchair') || cleanQuery.includes('ramp') || cleanQuery.includes('accessibility') || cleanQuery.includes('disab')) {
      return STADIUM_DATA.volunteerSops.wheelchair;
    }
    if (cleanQuery.includes('child') || cleanQuery.includes('lost') || cleanQuery.includes('kid') || cleanQuery.includes('separate')) {
      return STADIUM_DATA.volunteerSops.lost_child;
    }
    if (cleanQuery.includes('medical') || cleanQuery.includes('hurt') || cleanQuery.includes('heart') || cleanQuery.includes('doctor') || cleanQuery.includes('accident')) {
      return STADIUM_DATA.volunteerSops.medical;
    }
    if (cleanQuery.includes('evacuat') || cleanQuery.includes('fire') || cleanQuery.includes('emergency') || cleanQuery.includes('alarm')) {
      return STADIUM_DATA.volunteerSops.evacuation;
    }
    return null;
  },

  /**
   * Deterministically calculates dashboard metrics for Organizer
   * @param {Array} incidentsLog 
   * @returns {object}
   */
  calculateOrganizerMetrics(incidentsLog = []) {
    const totalOccupancy = 72450; // mock deterministic number
    const activeVolunteers = 142; // mock
    
    // total CO2 saved based on static transit factor
    const totalCO2Saved = 12450.4;
    
    const incidentsCount = incidentsLog.length + 3; // baseline mock + live reports
    const energyLoadKw = 4120;
    const waterDivertedKg = 8240;

    return {
      totalOccupancy,
      activeVolunteers,
      totalCO2Saved,
      incidentsCount,
      energyLoadKw,
      waterDivertedKg
    };
  }
};
export default businessLogic;
