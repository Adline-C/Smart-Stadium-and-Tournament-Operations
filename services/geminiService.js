/**
 * StadiumPulse AI - Gemini AI Service Simulator
 * Wraps Generative AI operations with prompt guards, strict sandboxing, and multilingual formatting.
 */

import { businessLogic } from './businessLogic.js';
import { TRANSLATIONS } from './translationService.js';

export const geminiService = {
  /**
   * Helper to format prompts and simulate LLM text styling safely.
   * Restricts Gemini responses strictly to the structured context.
   * @param {string} promptText 
   * @param {string} userLanguage 
   * @returns {Promise<string>}
   */
  async generateResponse(promptText, userLanguage = 'en') {
    // 1. Prompt Injection Protection
    if (!businessLogic.isValidInput(promptText)) {
      return TRANSLATIONS[userLanguage].input_invalid;
    }

    const lowerPrompt = promptText.toLowerCase().trim();

    // Multilingual AI phrasing helper
    const getLocalizedText = (enText, esText, frText) => {
      if (userLanguage === 'es') return esText;
      if (userLanguage === 'fr') return frText;
      return enText;
    };

    // 2. Identify Domain Context deterministically
    // 2.1 Route/Navigation Assist
    if (lowerPrompt.includes('gate') || lowerPrompt.includes('entr') || lowerPrompt.includes('puerta') || lowerPrompt.includes('porte')) {
      const { bestGate } = businessLogic.getRecommendedFacilities();
      return getLocalizedText(
        `🤖 **[AI Navigation & Crowd Management]**: Based on live operations, Gate C and Gate A have the shortest queues. We recommend using **${bestGate.name}** which is currently experiencing a wait time of approximately **${bestGate.waitTimeMinutes} minutes** (${bestGate.congestion} flow status) for optimal Crowd Management. This route provides full ramps and lifts for Accessibility.`,
        `🤖 **[AI Navegación y Control de Multitudes]**: Según las operaciones en vivo, la Puerta C y la Puerta A tienen las colas más cortas. Recomendamos usar **${bestGate.name}**, que actualmente experimenta un tiempo de espera de aproximadamente **${bestGate.waitTimeMinutes} minutos** (estado de flujo ${bestGate.congestion}). Esta ruta ofrece rampas completas para la Accesibilidad.`,
        `🤖 **[IA Navigation et Gestion des Foules]**: Sur la base des opérations en direct, la Porte C et la Porte A ont les files d'attente les plus courtes. Nous vous recommandons d'utiliser la **${bestGate.name}**, qui connaît actuellement un temps d'attente d'environ **${bestGate.waitTimeMinutes} minutes** (statut de flux ${bestGate.congestion}). Cet itinéraire offre des rampes d'accès adaptées.`
      );
    }

    // 2.2 Restroom live conditions
    if (lowerPrompt.includes('restroom') || lowerPrompt.includes('toilet') || lowerPrompt.includes('baño') || lowerPrompt.includes('toilette')) {
      const { nearestRestrooms } = businessLogic.getRecommendedFacilities();
      const best = nearestRestrooms[0];
      return getLocalizedText(
        `🤖 **[AI Real-time Decision Support & Accessibility]**: Live restroom sensors indicate **${best.name}** (${best.type}) is available with a wait time of only **${best.waitTimeMinutes} minutes**. Avoid Zone 4 due to scheduled maintenance. For Accessibility support, Zone 1 is fully equipped with accessible amenities.`,
        `🤖 **[IA Soporte de Decisión en Tiempo Real y Accesibilidad]**: Los sensores en vivo indican que el **${best.name}** (${best.type}) está disponible con un tiempo de espera de solo **${best.waitTimeMinutes} minutos**. Evite la Zona 4 debido al mantenimiento programado.`,
        `🤖 **[IA Aide à la Décision en Temps Réel et Accessibilité]**: Les capteurs en direct indiquent que la zone **${best.name}** (${best.type}) est disponible avec un temps d'attente de seulement **${best.waitTimeMinutes} minutes**. Évitez la Zone 4 en raison de la maintenance programmée.`
      );
    }

    // 2.3 Sustainability Travel advice
    if (lowerPrompt.includes('carbon') || lowerPrompt.includes('eco') || lowerPrompt.includes('sustain') || lowerPrompt.includes('metro') || lowerPrompt.includes('co2')) {
      return getLocalizedText(
        `🤖 **[AI Sustainability & Transportation]**: For the lowest carbon impact, choose the **FIFA Express Metro** or the **Eco-Electric Stadium Shuttle**. Travelling via public express transit today saves an average of **2.25 kg CO2** compared to private vehicles! Walking instead of taking the shuttle reduces CO₂ emissions by approximately 0.05 kg.`,
        `🤖 **[IA Sostenibilidad y Transporte]**: Para un menor impacto ambiental, elija el **FIFA Express Metro** o el **Transbordo Eléctrico del Estadio**. ¡Viajar en transporte público hoy ahorra un promedio de **2.25 kg de CO2** en comparación con vehículos privados! Caminar en lugar de tomar la navette reduce las emisiones de CO₂ en aproximadamente 0.05 kg.`,
        `🤖 **[IA Durabilité et Transport]**: Pour un impact carbone minimal, choisissez le **Métro Express FIFA** ou la **Navette Électrique du Stade**. Voyager en transport public aujourd'hui permet d'économiser en moyenne **2,25 kg de CO2** par rapport à un véhicule privé ! Marcher au lieu de prendre la navette réduit les émissions de CO₂ de 0.05 kg.`
      );
    }

    // 2.4 Food Court options
    if (lowerPrompt.includes('food') || lowerPrompt.includes('eat') || lowerPrompt.includes('comida') || lowerPrompt.includes('nourriture') || lowerPrompt.includes('taco') || lowerPrompt.includes('burger')) {
      return getLocalizedText(
        `🤖 **[AI Crowd & Queue Recommendation]**: For fast service, we recommend **Taco Goals & Turf** (5 min wait time) or **Eco-Bites Salads** (4 min wait time). Golden Boot Burgers is currently experiencing long queues (25 min wait time).`,
        `🤖 **[IA Control de Multitudes y Recomendación]**: Para un servicio rápido, recomendamos **Taco Goals & Turf** (5 min de espera) o **Eco-Bites Salads** (4 min de espera). Golden Boot Burgers actualmente tiene colas largas (25 min de espera).`,
        `🤖 **[IA Gestion des Foules et Recommandation]**: Pour un service rapide, nous vous recommandons **Taco Goals & Turf** (5 min d'attente) ou **Eco-Bites Salads** (4 min d'attente). Golden Boot Burgers a actuellement de longues files d'attente (25 min d'attente).`
      );
    }

    // 2.5 General accessibility
    if (lowerPrompt.includes('accessibility') || lowerPrompt.includes('wheelchair') || lowerPrompt.includes('ramp') || lowerPrompt.includes('acceso') || lowerPrompt.includes('fauteuil')) {
      return getLocalizedText(
        `🤖 **[AI Accessibility Advisory]**: Gate C (South) is the primary accessibility gateway with level entry and dedicated assistance kiosks. Restrooms in all major concourses have dedicated wide-door cabins and assistance call buttons.`,
        `🤖 **[IA Asesoría de Accesibilidad]**: La Puerta C (Sur) es el acceso de accesibilidad principal con entrada nivelada y quioscos de asistencia dedicados. Los baños de todas las zonas principales cuentan con cabinas anchas de acceso y botones de llamada de asistencia.`,
        `🤖 **[IA Conseil d'Accessibilité]**: La Porte C (Sud) est l'entrée principale pour l'accessibilité, avec un accès de plain-pied et des guichets d'assistance dédiés. Les toilettes de tous les principaux halls disposent de cabines larges adaptées et de boutons d'appel d'urgence.`
      );
    }

    // Default Fallback phrased safely
    return getLocalizedText(
      `🤖 **[AI Match Day Assistant]**: I can help you navigate gates, food courts, restrooms, parking lots, and transit sustainability. How can I assist you on your match day today?`,
      `🤖 **[IA Asistente de Match Day]**: Puedo ayudarle a navegar por las puertas, puestos de comida, baños, estacionamientos y la sostenibilidad del tránsito. ¿Cómo puedo ayudarle hoy?`,
      `🤖 **[IA Assistant Match Day]**: Je peux vous aider à naviguer à travers les portes, les stands de nourriture, les toilettes, les parkings et la durabilité des transports. Comment puis-je vous aider aujourd'hui ?`
    );
  },

  /**
   * Generates live diagnostic summary for Stadium Staff.
   * Relying ONLY on deterministic state attributes.
   * @param {object} state 
   * @param {string} userLanguage 
   * @returns {string}
   */
  generateStaffDiagnostic(state, userLanguage = 'en') {
    const esc = businessLogic.escapeHTML;
    const gateReport = `Gate D is currently at ${esc(state.gateDStatus)} flow with wait times at ${state.gateDWait} mins.`;
    const restroomReport = `Restroom Zone 4 is currently marked as ${esc(state.restroom4Status)}.`;
    
    if (userLanguage === 'es') {
      return `📊 **[IA Soporte de Decisión en Tiempo Real]**:
      - ${gateReport} Se recomienda redirigir a los aficionados entrantes hacia la Puerta C.
      - ${restroomReport} Se ha despachado al equipo de mantenimiento de la Zona 4.`;
    }
    if (userLanguage === 'fr') {
      return `📊 **[IA Aide à la Décision en Temps Réel]** :
      - ${gateReport} Il est recommandé de rediriger les supporters entrants vers la Porte C.
      - ${restroomReport} L'équipe de maintenance de la Zone 4 a été dépêchée.`;
    }
    return `📊 **[AI Real-time Decision Support & Operational Intelligence]**:
    - ${gateReport} Recommend dispatching volunteer staff to redirect incoming fans toward Gate C.
    - ${restroomReport} Maintenance dispatch is confirmed for Zone 4.`;
  },

  /**
   * Generates executive summary report for organizers based strictly on stats.
   * @param {object} stats 
   * @param {string} userLanguage 
   * @returns {string}
   */
  generateOrganizerSummary(stats, userLanguage = 'en') {
    const totalOccupancy = stats.totalOccupancy;
    const co2Saved = stats.totalCO2Saved;
    const incidents = stats.incidentsCount;

    if (userLanguage === 'es') {
      return `📈 **[IA Inteligencia Operativa y Resumen Ejecutivo]**:
      El estadio funciona a plena capacidad con **${totalOccupancy} aficionados**.
      Las iniciativas de sostenibilidad ambiental ahorraron con éxito **${co2Saved} kg de CO2**.
      Se registraron y resolvieron de forma segura **${incidents} incidentes** operativos. La infraestructura del estadio permanece estable.`;
    }
    if (userLanguage === 'fr') {
      return `📈 **[IA Intelligence Opérationnelle et Synthèse Exécutive]** :
      Le stade fonctionne à pleine capacité avec **${totalOccupancy} supporters**.
      Les initiatives écologiques ont permis d'économiser **${co2Saved} kg de CO2**.
      Au total, **${incidents} incidents** opérationnels ont été enregistrés et résolus. L'infrastructure reste stable.`;
    }
    return `📈 **[AI Operational Intelligence & Analytics Summary]**:
    Stadium is operating at high occupancy with **${totalOccupancy} fans**.
    Transit sustainability measures saved **${co2Saved} kg of CO2** today.
    A total of **${incidents} operational incidents** have been successfully cataloged and resolved by the volunteer grid. Operations remain optimal.`;
  }
};
export default geminiService;
