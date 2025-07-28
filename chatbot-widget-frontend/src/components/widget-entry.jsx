import React from 'react';
import { createRoot } from 'react-dom/client';
import Chatbot from '../Chatbot.jsx';

// Create the global widget object
window.MamaTegaChatbot = {
  init: function(options = {}) {
    const {
      position = 'bottom-right',
      theme = 'dark',
      targetId = 'ChatbotWidget'
    } = options;
    
    // Create container if it doesn't exist
    let container = document.getElementById(targetId);
    if (!container) {
      container = document.createElement('div');
      container.id = targetId;
      container.style.position = 'fixed';
      container.style.zIndex = '9999';
      
      // Position the widget
      if (position === 'bottom-right') {
        container.style.bottom = '20px';
        container.style.right = '20px';
      } else if (position === 'bottom-left') {
        container.style.bottom = '20px';
        container.style.left = '20px';
      } else if (position === 'top-right') {
        container.style.top = '20px';
        container.style.right = '20px';
      } else if (position === 'top-left') {
        container.style.top = '20px';
        container.style.left = '20px';
      }
      
      document.body.appendChild(container);
    }
    
    // Render the chatbot
    createRoot(container).render(<Chatbot theme={theme} />);
    
    console.log('MamaTega Chatbot initialized with options:', options);
  }
}; 



