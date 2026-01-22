/**
 * WebSocket客户端
 * 用于实时同步
 */

export interface SyncMessage {
  type: 'register' | 'sync' | 'ping' | 'pong' | 'sync_ack' | 'error' | 'registered';
  deviceId?: string;
  operations?: any[];
  count?: number;
  message?: string;
  lastSyncTime?: number;
}

export class SyncClient {
  private ws: WebSocket | null = null;
  private deviceId: string;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  constructor(url: string, deviceId: string) {
    this.url = url;
    this.deviceId = deviceId;
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
          console.log('WebSocket connected');
          this.reconnectAttempts = 0;
          this.register();
          resolve();
        };

        this.ws.onmessage = (event) => {
          this.handleMessage(JSON.parse(event.data));
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('WebSocket closed');
          this.attemptReconnect();
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  private register(): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.send({
        type: 'register',
        deviceId: this.deviceId,
        lastSyncTime: Date.now(),
      });
    }
  }

  private handleMessage(message: SyncMessage): void {
    switch (message.type) {
      case 'registered':
        console.log('Registered with device ID:', message.deviceId);
        break;
      case 'sync':
        this.handleSync(message.operations || []);
        break;
      case 'sync_ack':
        console.log('Sync acknowledged:', message.count);
        break;
      case 'error':
        console.error('Sync error:', message.message);
        break;
      default:
        console.warn('Unknown message type:', message.type);
    }
  }

  private handleSync(operations: any[]): void {
    // 处理同步操作
    console.log('Received sync operations:', operations);
    // 这里应该调用CRDT同步逻辑
  }

  send(message: SyncMessage): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket not connected, message not sent:', message);
    }
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        console.log(`Reconnecting... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        this.connect().catch((error) => {
          console.error('Reconnect failed:', error);
        });
      }, this.reconnectDelay * this.reconnectAttempts);
    } else {
      console.error('Max reconnect attempts reached');
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}
