import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="chat-container">
    <div class="chat-header">
      <div class="logo-container">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
      </div>
      <h1>Asistencia Móvil</h1>
    </div>
    <div class="chat-body">
      <div class="welcome-card">
        <h2>¿En qué te podemos ayudar?</h2>
        <p>El chat se está inicializando en la parte inferior de tu pantalla. Puedes hacer clic en el ícono del chat para hablar con un agente.</p>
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

  script.onerror = function() {
    // Fallback URL provided in the original script
    this.parentNode.removeChild(this);
    const fallbackScript = document.createElement('script');
    fallbackScript.id = scriptId;
    fallbackScript.src = 'https://ocprodpublicsamgs.blob.core.windows.net/livechatwidget/scripts/LiveChatBootstrapper.js';
    fallbackScript.async = true;
    
    fallbackScript.setAttribute('data-app-id', import.meta.env.VITE_APP_ID);
    fallbackScript.setAttribute('data-lcw-version', 'prod');
    fallbackScript.setAttribute('data-org-id', import.meta.env.VITE_ORG_ID);
    fallbackScript.setAttribute('data-org-url', import.meta.env.VITE_ORG_URL);
    
    document.body.appendChild(fallbackScript);
  };

  document.body.appendChild(script);
}

// Load the widget
loadOmnichannelWidget();
