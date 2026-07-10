# Testing Strategy - StadiumPulse AI

StadiumPulse AI includes a fully automated client-side test suite containing **30 tests** to verify routing, carbon emission math, translation presence, input sanitization, security rules, and prompt safety.

## Run Automated Tests

1. Start a local server:
   ```bash
   npx serve .
   ```
2. Open the page in your browser.
3. Click the **🧪 Run Tests** button in the header navigation menu.
4. Review the detailed test result listing and pass rate status.

## Test Areas Covered

- **Section 1: Security & Input Validation** (XSS prevention, script blocking, HTML escaping).
- **Section 2: Sustainability Calculations** (Zero emissions for walking, standard metro CO2 saving).
- **Section 3: Routing Logic & Accessibility Filters** (Accessible route exclusions).
- **Section 4: Crowd Recommendation Logic** (Optimal gate selection, restroom sorting, maintenance exclusions).
- **Section 5: SOP Matching** (Lost child keyword mapping, first aid mapping, evacuation mapping).
- **Section 6: Translation Presence** (Language keys in dictionaries, switching validation).
- **Section 7: AI Response Safety** (Prompt guard validation, deterministic constraints check).
