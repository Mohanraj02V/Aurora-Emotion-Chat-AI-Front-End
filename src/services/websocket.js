export class VoiceWebSocket {
  constructor(url, onMessage, onOpen, onClose, onError) {
    this.url = url;
    this.onMessage = onMessage;
    this.onOpen = onOpen;
    this.onClose = onClose;
    this.onError = onError;
    this.socket = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 1000;
  }

  connect() {
    try {
      const tokens = JSON.parse(localStorage.getItem('aurora_tokens') || '{}');
      const wsUrl = this.url.replace('http', 'ws');
      this.socket = new WebSocket(wsUrl);

      this.socket.onopen = (event) => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
        this.onOpen?.(event);
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.onMessage(data);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      this.socket.onclose = (event) => {
        console.log('WebSocket disconnected:', event.code, event.reason);
        this.onClose?.(event);
        
        if (event.code !== 1000 && this.reconnectAttempts < this.maxReconnectAttempts) {
          this.reconnect();
        }
      };

      this.socket.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.onError?.(error);
      };

    } catch (error) {
      console.error('WebSocket connection error:', error);
    }
  }

  reconnect() {
    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
    
    console.log(`Attempting to reconnect in ${delay}ms...`);
    setTimeout(() => this.connect(), delay);
  }

  send(data) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
      return true;
    }
    return false;
  }

  disconnect() {
    if (this.socket) {
      this.socket.close(1000, 'User disconnected');
      this.socket = null;
    }
  }

  isConnected() {
    return this.socket && this.socket.readyState === WebSocket.OPEN;
  }
}

export const createVoiceStreamSocket = (callbacks) => {
  return new VoiceWebSocket(
    'ws://localhost:8000/ws/voice/stream/',
    callbacks.onMessage,
    callbacks.onOpen,
    callbacks.onClose,
    callbacks.onError
  );
};

export const createVoiceStatusSocket = (callbacks) => {
  return new VoiceWebSocket(
    'ws://localhost:8000/ws/voice/status/',
    callbacks.onMessage,
    callbacks.onOpen,
    callbacks.onClose,
    callbacks.onError
  );
};