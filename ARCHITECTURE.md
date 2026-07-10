# System Architecture - StadiumPulse AI

StadiumPulse AI is designed using a clean, modular Single Page Application (SPA) architecture constructed with vanilla web APIs for high efficiency.

## Folder Structure

```text
/
├── index.html            # Main entry template with accessibility landmarks
├── app.js                # Core controller managing application state
├── css/
│   └── styles.css        # Premium styling system, focus variables, modes
├── data/
│   └── stadiumData.js    # Predefined stadium state parameters and official SOPs
├── services/
│   ├── businessLogic.js  # Calculators (sustainability, routes, wait times)
│   ├── geminiService.js  # Secure AI generation wrappers & injection guards
│   └── translationService.js # Multilingual dictionary management
├── components/
│   ├── Header.js         # Controls, accessibility switches, logo
│   ├── RoleSelector.js   # Landing card dashboard selector
│   ├── FanDashboard.js   # Match Day Fan AI companion
│   ├── VolunteerDashboard.js # Official SOP finder and incident logger
│   ├── StaffDashboard.js # Operations live dashboard with mock toggles
│   └── OrganizerDashboard.js # Charts & summaries analytics center
└── tests/
    └── testSuite.js      # Automated unit & integration tests suite
```

## Architectural Design Rules

1. **Deterministic Calculations Layer**: All business metrics, carbon savings estimates, and route walking-times are strictly computed in `businessLogic.js`. Generative AI is never permitted to perform math.
2. **Safe Rendering Rule**: Custom HTML generation must exclusively use `document.createElement`, `textContent`, and `appendChild`. The use of `innerHTML` or `insertAdjacentHTML` is completely forbidden to block Cross-Site Scripting (XSS).
