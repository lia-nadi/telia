import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="mobile-container">
    <div class="app-header">
      <div class="header-left">
        <button class="icon-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
        <h1>Chatbot</h1>
      </div>
      <button class="icon-btn">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
      </button>
    </div>
    
    <div class="app-body" id="chat-wrapper">
      <div class="loading-state">
        <div class="spinner"></div>
        <p>Conectando con Telia...</p>
      </div>
    </div>
  </div>
`

// Dynamically load the Microsoft Omnichannel LCWidget
function loadOmnichannelWidget() {
  const scriptId = 'Microsoft_Omnichannel_LCWidget';
  
  if (document.getElementById(scriptId)) {
    return; // Already loaded
  }

  const script = document.createElement('script');
  script.id = scriptId;
  script.src = 'https://oc-cdn-public-sam.azureedge.net/livechatwidget/scripts/LiveChatBootstrapper.js';
  script.async = true;

  // Set the credentials from the Vite environment variables
  script.setAttribute('data-app-id', import.meta.env.VITE_APP_ID);
  script.setAttribute('data-lcw-version', 'prod');
  script.setAttribute('data-org-id', import.meta.env.VITE_ORG_ID);
  script.setAttribute('data-org-url', import.meta.env.VITE_ORG_URL);

  script.onload = function() {
    startAndEmbedTelia();
  };

  script.onerror = function() {
    this.parentNode.removeChild(this);
    const fallbackScript = document.createElement('script');
    fallbackScript.id = scriptId;
    fallbackScript.src = 'https://ocprodpublicsamgs.blob.core.windows.net/livechatwidget/scripts/LiveChatBootstrapper.js';
    fallbackScript.async = true;
    
    fallbackScript.setAttribute('data-app-id', import.meta.env.VITE_APP_ID);
    fallbackScript.setAttribute('data-lcw-version', 'prod');
    fallbackScript.setAttribute('data-org-id', import.meta.env.VITE_ORG_ID);
    fallbackScript.setAttribute('data-org-url', import.meta.env.VITE_ORG_URL);
    
    fallbackScript.onload = function() {
      startAndEmbedTelia();
    };

    document.body.appendChild(fallbackScript);
  };

  document.body.appendChild(script);
}

function startAndEmbedTelia() {
  let chatStarted = false;

  const initChat = () => {
    if (chatStarted) return;
    if (window.Microsoft && window.Microsoft.Omnichannel && window.Microsoft.Omnichannel.LiveChatWidget && window.Microsoft.Omnichannel.LiveChatWidget.SDK) {
      chatStarted = true;
      console.log("Iniciando chat de Telia...");
      window.Microsoft.Omnichannel.LiveChatWidget.SDK.startChat();
      
      // Ocultar el estado de carga sin mover el iframe para evitar que se rompa
      const embedInterval = setInterval(() => {
        // Omnichannel injects an iframe when the chat is ready
        const chatIframe = document.querySelector('iframe');
        // También buscamos div[id^="lcw"]
        const lcwContainer = document.querySelector('div[id^="lcw"]') || document.getElementById('live-chat-widget');
        
        if (chatIframe || lcwContainer) {
          clearInterval(embedInterval);
          document.querySelector('.loading-state').style.display = 'none';
        }
      }, 500);
    }
  };

  // El SDK de Omnichannel emite este evento cuando está listo
  window.addEventListener("lcw:ready", initChat);

  // Fallback por si el evento no se captura
  const checkInterval = setInterval(() => {
    if (window.Microsoft && window.Microsoft.Omnichannel && window.Microsoft.Omnichannel.LiveChatWidget && window.Microsoft.Omnichannel.LiveChatWidget.SDK) {
      clearInterval(checkInterval);
      initChat();
    }
  }, 1000);
}

// Load the widget
loadOmnichannelWidget();
