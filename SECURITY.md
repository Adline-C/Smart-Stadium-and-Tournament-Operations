# Security Policies - StadiumPulse AI

StadiumPulse AI is designed around a **Secure-by-Default** pattern to ensure stable deployment during high-profile international events like the FIFA World Cup 2026.

## Security Controls

1. **No Dangerous DOM APIs**: Completely avoids `innerHTML`, `outerHTML`, and `insertAdjacentHTML`. Content is attached using `textContent` and programmatically-generated DOM elements.
2. **AI Prompt Injection Guarding**: Gemini service inputs are thoroughly validated using strict character restriction expressions in `businessLogic.isValidInput()`. Any queries containing tag brackets or SQL quotes are rejected prior to sending to the generative layer.
3. **Data Sandboxing**: The simulated model only has access to contextual records prepared in our localized parameters. It cannot query external servers or construct fake facilities.
4. **Rel Noopener**: Any external links use `target="_blank"` together with `rel="noopener noreferrer"`.
