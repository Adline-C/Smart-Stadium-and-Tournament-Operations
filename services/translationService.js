/**
 * StadiumPulse AI - Multilingual Translation Service
 * Handles instant language switching for UI elements.
 */

export const TRANSLATIONS = {
  en: {
    app_title: "StadiumPulse AI",
    tagline: "FIFA World Cup 2026 Operations & Fan Experience",
    select_role: "Select Your Role",
    role_fan: "Match Day Fan",
    role_volunteer: "Event Volunteer",
    role_staff: "Stadium Venue Staff",
    role_organizer: "FIFA Organizer",
    back_to_roles: "Change User Role",
    language: "Language",
    accessibility_mode: "Accessibility Theme",
    accessibility_standard: "Standard Contrast",
    accessibility_contrast: "High Contrast",
    accessibility_large_text: "Large Text Mode",
    reduced_motion: "Reduced Motion",
    navigation: "Navigation",
    crowd_management: "Crowd Management",
    sustainability: "Sustainability",
    transportation: "Transportation",
    
    // Fan dashboard
    fan_welcome: "Welcome Fan! Your AI Match Day Assistant is ready.",
    ask_ai_placeholder: "Ask about gates, restrooms, routes, food, transport...",
    ask_ai_btn: "Ask Assistant",
    ai_thinking: "AI Assistant is analyzing stadium conditions...",
    carbon_savings: "Sustainability Travel Impact",
    carbon_footprint_label: "Est. Carbon Footprint",
    co2_savings_label: "Savings vs Private Car",
    accessible_routes_only: "Show Accessible Routes Only (Ramps & Elevators)",
    congestion_green: "Low Congestion (Fast)",
    congestion_yellow: "Moderate Congestion",
    congestion_red: "High Congestion (Expect Delays)",
    walking_time: "Est. Walking Time",
    minutes: "mins",
    gate_recommendation: "Recommended Gate",
    restroom_status: "Restroom Live Status",
    food_wait_time: "Food Court Wait Times",
    
    // Volunteer Dashboard
    volunteer_welcome: "Volunteer Copilot - Official FIFA Guidelines",
    search_sop_placeholder: "Search emergency/incident SOPs (e.g., lost child, wheelchair)...",
    search_sop_btn: "Find SOP Guidelines",
    active_incident_report: "Log & Track Incident",
    incident_type: "Incident Type",
    incident_location: "Incident Location (Gate/Zone)",
    incident_details: "Additional Details",
    incident_submit: "Report Incident to Operations",
    sop_steps_title: "Standard Operating Procedure Guidelines:",
    escalation_procedure: "Escalation Procedure:",
    no_sop_found: "No specific SOP found. Refer to general safety protocol or contact supervisor.",
    reported_incidents_list: "Reported Incidents Log",
    incident_status_pending: "Dispatched / Pending",
    incident_status_resolved: "Resolved / Safe",

    // Staff Dashboard
    staff_welcome: "Stadium Operations & Monitoring Console",
    metric_gates: "Gate Wait Times",
    metric_restrooms: "Restroom Status",
    metric_food: "Food Stall Congestion",
    metric_parking: "Parking Lot Occupancy",
    ai_diagnostic: "Request AI Diagnostic",
    staff_alert: "Active Maintenance / Security Alerts",
    trigger_alert: "Trigger Mock Incident Alert",

    // Organizer Dashboard
    organizer_welcome: "FIFA Tournament Executive Analytics",
    analytics_overview: "Tournament Analytics Overview",
    metric_total_fans: "Total Stadium Occupancy",
    metric_active_volunteers: "Active Duty Volunteers",
    metric_carbon_saved: "Total CO2 Saved Today (kg)",
    metric_incidents_logged: "Total Incidents Handled",
    executive_insights_title: "Gemini Executive Insights",
    generate_insights_btn: "Generate Executive Report",
    energy_consumption: "Energy Grid Status",
    waste_diverted: "Waste Diverted from Landfill",

    // Security & Error messages
    input_invalid: "Invalid characters detected. Please search using standard text.",
    system_error: "An operations service error occurred. Please try again."
  },
  es: {
    app_title: "StadiumPulse AI",
    tagline: "Operaciones y Experiencia del Aficionado de la Copa Mundial FIFA 2026",
    select_role: "Seleccione su Rol",
    role_fan: "Aficionado del Partido",
    role_volunteer: "Voluntario del Evento",
    role_staff: "Personal del Estadio",
    role_organizer: "Organizador de la FIFA",
    back_to_roles: "Cambiar Rol de Usuario",
    language: "Idioma",
    accessibility_mode: "Tema de Accesibilidad",
    accessibility_standard: "Contraste Estándar",
    accessibility_contrast: "Alto Contraste",
    accessibility_large_text: "Modo de Texto Grande",
    reduced_motion: "Movimiento Reducido",
    navigation: "Navegación",
    crowd_management: "Gestión de Multitudes",
    sustainability: "Sostenibilidad",
    transportation: "Transporte",

    // Fan dashboard
    fan_welcome: "¡Bienvenido Fan! Su Asistente de Match Day AI está listo.",
    ask_ai_placeholder: "Pregunte sobre puertas, baños, rutas, comida, transporte...",
    ask_ai_btn: "Preguntar al Asistente",
    ai_thinking: "El asistente de IA está analizando las condiciones del estadio...",
    carbon_savings: "Impacto del Viaje Sostenible",
    carbon_footprint_label: "Huella de Carbono Est.",
    co2_savings_label: "Ahorro vs Auto Privado",
    accessible_routes_only: "Mostrar solo rutas accesibles (rampas y ascensores)",
    congestion_green: "Poca Congestión (Rápido)",
    congestion_yellow: "Congestión Moderada",
    congestion_red: "Alta Congestión (Espere Retrasos)",
    walking_time: "Tiempo Est. de Caminata",
    minutes: "min",
    gate_recommendation: "Puerta Recomendada",
    restroom_status: "Estado en Vivo de Baños",
    food_wait_time: "Tiempos de Espera de Comida",

    // Volunteer Dashboard
    volunteer_welcome: "Copiloto de Voluntarios - Pautas Oficiales de la FIFA",
    search_sop_placeholder: "Buscar SOP de emergencia/incidentes (ej. niño perdido, silla de ruedas)...",
    search_sop_btn: "Buscar Pautas de SOP",
    active_incident_report: "Registrar y Rastrear Incidente",
    incident_type: "Tipo de Incidente",
    incident_location: "Ubicación del Incidente (Puerta/Zona)",
    incident_details: "Detalles Adicionales",
    incident_submit: "Reportar Incidente a Operaciones",
    sop_steps_title: "Pautas del Procedimiento Operativo Estándar:",
    escalation_procedure: "Procedimiento de Escalar:",
    no_sop_found: "No se encontró ningún SOP específico. Consulte el protocolo general o contacte al supervisor.",
    reported_incidents_list: "Registro de Incidentes Reportados",
    incident_status_pending: "Despachado / Pendiente",
    incident_status_resolved: "Resuelto / Seguro",

    // Staff Dashboard
    staff_welcome: "Consola de Operaciones y Monitoreo del Estadio",
    metric_gates: "Tiempos de Espera en Puertas",
    metric_restrooms: "Estado de Baños",
    metric_food: "Congestión en Puestos de Comida",
    metric_parking: "Ocupación de Estacionamiento",
    ai_diagnostic: "Solicitar Diagnóstico de IA",
    staff_alert: "Alertas Activas de Mantenimiento / Seguridad",
    trigger_alert: "Activar Alerta de Incidente Simulado",

    // Organizer Dashboard
    organizer_welcome: "Análisis Ejecutivo del Torneo FIFA",
    analytics_overview: "Resumen de Análisis del Torneo",
    metric_total_fans: "Ocupación Total del Estadio",
    metric_active_volunteers: "Voluntarios en Servicio Activo",
    metric_carbon_saved: "Total de CO2 Ahorrado Hoy (kg)",
    metric_incidents_logged: "Total de Incidentes Gestionados",
    executive_insights_title: "Informes Ejecutivos de Gemini",
    generate_insights_btn: "Generar Informe Ejecutivo",
    energy_consumption: "Estado de la Red Energética",
    waste_diverted: "Residuos Desviados de Vertederos",

    // Security & Error messages
    input_invalid: "Caracteres no válidos detectados. Busque utilizando texto estándar.",
    system_error: "Ocurrió un error en el servicio de operaciones. Inténtelo de nuevo."
  },
  fr: {
    app_title: "StadiumPulse AI",
    tagline: "Opérations et Expérience des Supporters de la Coupe du Monde de la FIFA 2026",
    select_role: "Sélectionnez Votre Rôle",
    role_fan: "Supporter du Match",
    role_volunteer: "Bénévole de l'Événement",
    role_staff: "Personnel du Stade",
    role_organizer: "Organisateur de la FIFA",
    back_to_roles: "Changer de Rôle Utilisateur",
    language: "Langue",
    accessibility_mode: "Thème d'Accessibilité",
    accessibility_standard: "Contraste Standard",
    accessibility_contrast: "Contraste Élevé",
    accessibility_large_text: "Mode Grand Texte",
    reduced_motion: "Mouvement Réduit",
    navigation: "Navigation",
    crowd_management: "Gestion des Foules",
    sustainability: "Durabilité",
    transportation: "Transport",

    // Fan dashboard
    fan_welcome: "Bienvenue, Supporter ! Votre Assistant Match Day IA est prêt.",
    ask_ai_placeholder: "Posez vos questions sur les portes, toilettes, itinéraires, nourriture, transports...",
    ask_ai_btn: "Demander à l'Assistant",
    ai_thinking: "L'assistant IA analyse les conditions du stade...",
    carbon_savings: "Impact de Transport Durable",
    carbon_footprint_label: "Empreinte Carbone Est.",
    co2_savings_label: "Économies vs Voiture Privée",
    accessible_routes_only: "Afficher uniquement les itinéraires accessibles (rampes et ascenseurs)",
    congestion_green: "Faible Congestion (Rapide)",
    congestion_yellow: "Congestion Modérée",
    congestion_red: "Forte Congestion (Attente Prévue)",
    walking_time: "Temps de Marche Est.",
    minutes: "min",
    gate_recommendation: "Porte Recommandée",
    restroom_status: "Statut en Direct des Toilettes",
    food_wait_time: "Temps d'Attente des Stands",

    // Volunteer Dashboard
    volunteer_welcome: "Copilote des Bénévoles - Directives Officielles de la FIFA",
    search_sop_placeholder: "Rechercher un SOP d'urgence/incident (ex. enfant perdu, fauteuil roulant)...",
    search_sop_btn: "Trouver les Directives du SOP",
    active_incident_report: "Enregistrer et Suivre un Incident",
    incident_type: "Type d'Incident",
    incident_location: "Lieu de l'Incident (Porte/Zone)",
    incident_details: "Détails Supplémentaires",
    incident_submit: "Signaler l'Incident aux Opérations",
    sop_steps_title: "Directives de la Procédure Opérationnelle Standard :",
    escalation_procedure: "Procédure d'Escalade :",
    no_sop_found: "Aucun SOP spécifique trouvé. Veuillez vous référer au protocole de sécurité général ou contacter un superviseur.",
    reported_incidents_list: "Journal des Incidents Signalés",
    incident_status_pending: "Déployé / En cours",
    incident_status_resolved: "Résolu / Sécurisé",

    // Staff Dashboard
    staff_welcome: "Console de Surveillance et d'Opérations du Stade",
    metric_gates: "Temps d'Attente aux Portes",
    metric_restrooms: "Statut des Toilettes",
    metric_food: "Congestion des Stands de Nourriture",
    metric_parking: "Occupation des Parkings",
    ai_diagnostic: "Demander un Diagnostic IA",
    staff_alert: "Alertes Actives de Maintenance / Sécurité",
    trigger_alert: "Déclencher une Alerte d'Incident Simulé",

    // Organizer Dashboard
    organizer_welcome: "Analyses Exécutives du Tournoi de la FIFA",
    analytics_overview: "Aperçu des Analyses du Tournoi",
    metric_total_fans: "Occupation Totale du Stade",
    metric_active_volunteers: "Bénévoles en Service Actif",
    metric_carbon_saved: "Total de CO2 Économisé Aujourd'hui (kg)",
    metric_incidents_logged: "Total des Incidents Gérés",
    executive_insights_title: "Rapports Exécutifs Gemini",
    generate_insights_btn: "Générer un Rapport Exécutif",
    energy_consumption: "Statut du Réseau Énergétique",
    waste_diverted: "Déchets Détournés des Décharges",

    // Security & Error messages
    input_invalid: "Caractères invalides détectés. Veuillez effectuer votre recherche avec du texte standard.",
    system_error: "Une erreur du service des opérations est survenue. Veuillez réessayer."
  }
};

class TranslationService {
  constructor() {
    this.currentLanguage = 'en';
  }

  getCurrentLanguage() {
    return this.currentLanguage;
  }

  setLanguage(lang) {
    if (TRANSLATIONS[lang]) {
      this.currentLanguage = lang;
      document.documentElement.lang = lang;
      return true;
    }
    return false;
  }

  translate(key) {
    const dictionary = TRANSLATIONS[this.currentLanguage] || TRANSLATIONS['en'];
    return dictionary[key] || key;
  }
}

export const translationService = new TranslationService();
