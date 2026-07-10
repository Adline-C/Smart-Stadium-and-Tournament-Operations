/**
 * FanDashboard Component
 * Provides Match Day Assistant, Sustainable Smart Transit, and Facility Guides.
 */

import { translationService } from '../services/translationService.js';
import { geminiService } from '../services/geminiService.js';
import { businessLogic } from '../services/businessLogic.js';
import { STADIUM_DATA } from '../data/stadiumData.js';

export function renderFanDashboard(container) {
  container.textContent = '';

  const dashboardGrid = document.createElement('div');
  dashboardGrid.setAttribute('class', 'grid');

  // Left Column - Match Day AI Assistant
  const assistantCard = document.createElement('div');
  assistantCard.setAttribute('class', 'card');
  assistantCard.setAttribute('id', 'fan-assistant-card');
  
  const h3Assistant = document.createElement('h3');
  h3Assistant.setAttribute('class', 'card-title');
  h3Assistant.textContent = '🤖 ' + translationService.translate('fan_welcome');
  assistantCard.appendChild(h3Assistant);

  const chatContainer = document.createElement('div');
  chatContainer.setAttribute('class', 'chat-container');

  const chatMessages = document.createElement('div');
  chatMessages.setAttribute('class', 'chat-messages');
  chatMessages.setAttribute('aria-live', 'polite');
  chatMessages.setAttribute('id', 'chat-log');
  
  // Default welcome message
  const welcomeMsg = document.createElement('div');
  welcomeMsg.setAttribute('class', 'message message-ai');
  welcomeMsg.textContent = translationService.translate('fan_welcome');
  chatMessages.appendChild(welcomeMsg);
  
  chatContainer.appendChild(chatMessages);

  const inputArea = document.createElement('div');
  inputArea.setAttribute('class', 'chat-input-area');

  const textInput = document.createElement('input');
  textInput.setAttribute('type', 'text');
  textInput.setAttribute('id', 'fan-query-input');
  textInput.setAttribute('placeholder', translationService.translate('ask_ai_placeholder'));
  textInput.setAttribute('aria-label', translationService.translate('ask_ai_placeholder'));
  inputArea.appendChild(textInput);

  const sendBtn = document.createElement('button');
  sendBtn.setAttribute('id', 'fan-send-btn');
  sendBtn.setAttribute('class', 'primary');
  sendBtn.textContent = translationService.translate('ask_ai_btn');
  inputArea.appendChild(sendBtn);

  chatContainer.appendChild(inputArea);
  assistantCard.appendChild(chatContainer);
  dashboardGrid.appendChild(assistantCard);

  // Right Column - Smart Transit & Sustainability
  const transitCard = document.createElement('div');
  transitCard.setAttribute('class', 'card');
  transitCard.setAttribute('id', 'fan-transit-card');

  const h3Transit = document.createElement('h3');
  h3Transit.setAttribute('class', 'card-title');
  h3Transit.textContent = '🌱 ' + translationService.translate('carbon_savings');
  transitCard.appendChild(h3Transit);

  // Toggle for accessible-only routes
  const toggleGroup = document.createElement('div');
  toggleGroup.setAttribute('class', 'form-group');
  
  const checkboxLabel = document.createElement('label');
  checkboxLabel.setAttribute('style', 'display: flex; align-items: center; gap: 10px; cursor: pointer;');
  
  const checkbox = document.createElement('input');
  checkbox.setAttribute('type', 'checkbox');
  checkbox.setAttribute('id', 'accessible-routes-toggle');
  checkbox.setAttribute('style', 'width: auto;');
  checkboxLabel.appendChild(checkbox);
  
  const labelText = document.createTextNode(translationService.translate('accessible_routes_only'));
  checkboxLabel.appendChild(labelText);
  toggleGroup.appendChild(checkboxLabel);
  transitCard.appendChild(toggleGroup);

  // Live Transit Options List
  const transitListContainer = document.createElement('div');
  transitListContainer.setAttribute('id', 'transit-options-list');
  transitCard.appendChild(transitListContainer);

  dashboardGrid.appendChild(transitCard);

  // Second Row - Live Facility Information (Gates, Restrooms, Food Courts)
  const facilitiesCard = document.createElement('div');
  facilitiesCard.setAttribute('class', 'card');
  facilitiesCard.setAttribute('style', 'grid-column: 1 / -1;');
  facilitiesCard.setAttribute('id', 'fan-facilities-card');

  const h3Fac = document.createElement('h3');
  h3Fac.setAttribute('class', 'card-title');
  h3Fac.textContent = '🏟️ Stadium Facility Status';
  facilitiesCard.appendChild(h3Fac);

  const facGrid = document.createElement('div');
  facGrid.setAttribute('class', 'grid');
  facGrid.setAttribute('style', 'grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); margin-top: 10px;');

  // Gates List
  const gatesDiv = document.createElement('div');
  const gateHeader = document.createElement('h4');
  gateHeader.textContent = '🚪 Gate Entrance Wait times';
  gatesDiv.appendChild(gateHeader);
  
  const gateList = document.createElement('ul');
  gateList.setAttribute('style', 'list-style: none; margin-top: 10px;');
  STADIUM_DATA.gates.forEach(gate => {
    const li = document.createElement('li');
    li.setAttribute('style', 'display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--border-color);');
    
    const nameSpan = document.createElement('span');
    nameSpan.textContent = gate.name;
    li.appendChild(nameSpan);

    const infoSpan = document.createElement('span');
    const badgeClass = gate.congestion === 'Green' ? 'badge badge-green' : (gate.congestion === 'Yellow' ? 'badge badge-yellow' : 'badge badge-red');
    infoSpan.setAttribute('class', badgeClass);
    infoSpan.textContent = `${gate.waitTimeMinutes} mins (${gate.status})`;
    li.appendChild(infoSpan);
    
    gateList.appendChild(li);
  });
  gatesDiv.appendChild(gateList);
  facGrid.appendChild(gatesDiv);

  // Restrooms List
  const restroomsDiv = document.createElement('div');
  const restroomHeader = document.createElement('h4');
  restroomHeader.textContent = '🚽 ' + translationService.translate('restroom_status');
  restroomsDiv.appendChild(restroomHeader);

  const restroomList = document.createElement('ul');
  restroomList.setAttribute('style', 'list-style: none; margin-top: 10px;');
  STADIUM_DATA.restrooms.forEach(restroom => {
    const li = document.createElement('li');
    li.setAttribute('style', 'display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--border-color);');
    
    const nameSpan = document.createElement('span');
    nameSpan.textContent = restroom.name;
    li.appendChild(nameSpan);

    const infoSpan = document.createElement('span');
    const badgeClass = restroom.congestion === 'Green' ? 'badge badge-green' : (restroom.congestion === 'Yellow' ? 'badge badge-yellow' : 'badge badge-red');
    infoSpan.setAttribute('class', badgeClass);
    infoSpan.textContent = restroom.status === 'Maintenance' ? 'Maintenance' : `${restroom.waitTimeMinutes} mins`;
    li.appendChild(infoSpan);

    restroomList.appendChild(li);
  });
  restroomsDiv.appendChild(restroomList);
  facGrid.appendChild(restroomsDiv);

  // Food Court List
  const foodDiv = document.createElement('div');
  const foodHeader = document.createElement('h4');
  foodHeader.textContent = '🍔 ' + translationService.translate('food_wait_time');
  foodDiv.appendChild(foodHeader);

  const foodList = document.createElement('ul');
  foodList.setAttribute('style', 'list-style: none; margin-top: 10px;');
  STADIUM_DATA.foodCourts.forEach(food => {
    const li = document.createElement('li');
    li.setAttribute('style', 'display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--border-color);');
    
    const nameSpan = document.createElement('span');
    nameSpan.textContent = food.name;
    li.appendChild(nameSpan);

    const infoSpan = document.createElement('span');
    const badgeClass = food.crowdLevel === 'Low' ? 'badge badge-green' : (food.crowdLevel === 'Medium' ? 'badge badge-yellow' : 'badge badge-red');
    infoSpan.setAttribute('class', badgeClass);
    infoSpan.textContent = `${food.waitTimeMinutes} mins`;
    li.appendChild(infoSpan);

    foodList.appendChild(li);
  });
  foodDiv.appendChild(foodList);
  facGrid.appendChild(foodDiv);

  facilitiesCard.appendChild(facGrid);
  dashboardGrid.appendChild(facilitiesCard);
  container.appendChild(dashboardGrid);

  // Helper function to render transit options based on toggle state
  const renderTransit = () => {
    transitListContainer.textContent = '';
    const showAccessibleOnly = checkbox.checked;
    const list = businessLogic.getTransitOptions(showAccessibleOnly);

    list.forEach(transit => {
      const { emissions, savings } = businessLogic.calculateSustainabilityImpact(transit.id);
      
      const item = document.createElement('div');
      item.setAttribute('style', 'margin-top: 12px; padding: 12px; background: rgba(255, 255, 255, 0.05); border-radius: 8px;');
      
      const flexHeader = document.createElement('div');
      flexHeader.setAttribute('style', 'display: flex; justify-content: space-between; font-weight: 600;');
      
      const name = document.createElement('span');
      name.textContent = `${transit.name} (${transit.travelTimeMinutes} mins)`;
      flexHeader.appendChild(name);
      
      const emissionSpan = document.createElement('span');
      emissionSpan.setAttribute('style', 'color: var(--accent-color);');
      emissionSpan.textContent = `${emissions} kg CO2`;
      flexHeader.appendChild(emissionSpan);
      
      item.appendChild(flexHeader);
      
      const savingsP = document.createElement('p');
      savingsP.setAttribute('style', 'font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px;');
      savingsP.textContent = `Savings vs private vehicle: ${savings} kg CO2`;
      item.appendChild(savingsP);

      transitListContainer.appendChild(item);
    });
  };

  checkbox.addEventListener('change', renderTransit);
  renderTransit(); // initial draw

  // Event handler for AI Chat submit
  const submitChat = async () => {
    const rawVal = textInput.value;
    if (!rawVal.trim()) return;

    if (!businessLogic.isValidInput(rawVal)) {
      const err = document.createElement('div');
      err.setAttribute('class', 'message message-ai');
      err.textContent = translationService.translate('input_invalid');
      chatMessages.appendChild(err);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return;
    }

    const cleanInput = businessLogic.escapeHTML(rawVal);
    
    // Append User Message
    const userMsg = document.createElement('div');
    userMsg.setAttribute('class', 'message message-user');
    userMsg.textContent = cleanInput;
    chatMessages.appendChild(userMsg);
    
    textInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Show AI Thinking Indicator
    const thinking = document.createElement('div');
    thinking.setAttribute('class', 'message message-ai');
    thinking.setAttribute('id', 'chat-ai-thinking');
    thinking.textContent = translationService.translate('ai_thinking');
    chatMessages.appendChild(thinking);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Generate AI Response safely
    try {
      const response = await geminiService.generateResponse(cleanInput, translationService.getCurrentLanguage());
      if (document.getElementById('chat-ai-thinking')) {
        chatMessages.removeChild(thinking);
      }
      const aiMsg = document.createElement('div');
      aiMsg.setAttribute('class', 'message message-ai');
      
      // AI output can contain bold formatting (**text**) -> we handle rendering safely
      if (response.includes('**')) {
        const parts = response.split('**');
        parts.forEach((part, index) => {
          if (index % 2 === 1) {
            const bold = document.createElement('strong');
            bold.textContent = part;
            aiMsg.appendChild(bold);
          } else {
            const textNode = document.createTextNode(part);
            aiMsg.appendChild(textNode);
          }
        });
      } else {
        aiMsg.textContent = response;
      }
      
      chatMessages.appendChild(aiMsg);
    } catch (e) {
      if (document.getElementById('chat-ai-thinking')) {
        chatMessages.removeChild(thinking);
      }
      const err = document.createElement('div');
      err.setAttribute('class', 'message message-ai');
      err.textContent = translationService.translate('system_error');
      chatMessages.appendChild(err);
    }
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  sendBtn.addEventListener('click', submitChat);
  textInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      submitChat();
    }
  });
}
export default renderFanDashboard;
