import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer } from 'http';
import cors from 'cors';
// import { CRDTOperation } from '@notemind/database';

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

interface Client {
  ws: WebSocket;
  deviceId: string;
  lastSyncTime: number;
}

const clients = new Map<string, Client>();

// WebSocket连接处理
wss.on('connection', (ws: WebSocket) => {
  let client: Client | null = null;

  ws.on('message', (message: string) => {
    try {
      const data = JSON.parse(message.toString());
      
      switch (data.type) {
        case 'register':
          client = {
            ws,
            deviceId: data.deviceId,
            lastSyncTime: data.lastSyncTime || 0,
          };
          clients.set(data.deviceId, client);
          ws.send(JSON.stringify({ type: 'registered', deviceId: data.deviceId }));
          break;

        case 'sync':
          handleSync(client!, data.operations);
          break;

        case 'ping':
          ws.send(JSON.stringify({ type: 'pong' }));
          break;

        default:
          console.warn('Unknown message type:', data.type);
      }
    } catch (error) {
      console.error('Error handling message:', error);
      ws.send(JSON.stringify({ type: 'error', message: 'Invalid message format' }));
    }
  });

  ws.on('close', () => {
    if (client) {
      clients.delete(client.deviceId);
    }
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

// 处理同步操作
function handleSync(client: Client, operations: any[]) {
  // 广播操作到其他客户端
  const broadcastOperations: any[] = [];
  
  for (const operation of operations) {
    // 验证操作
    if (validateOperation(operation)) {
      broadcastOperations.push(operation);
    }
  }

  // 发送给所有其他客户端
  clients.forEach((otherClient) => {
    if (otherClient.deviceId !== client.deviceId) {
      otherClient.ws.send(
        JSON.stringify({
          type: 'sync',
          operations: broadcastOperations,
        })
      );
    }
  });

  // 确认收到
  client.ws.send(
    JSON.stringify({
      type: 'sync_ack',
      count: broadcastOperations.length,
    })
  );
}

// 验证操作
function validateOperation(operation: any): boolean {
  return (
    operation.id &&
    operation.type &&
    operation.table &&
    operation.rowId &&
    operation.timestamp &&
    operation.deviceId
  );
}

// HTTP API
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// API Routes
import libraryRouter from './routes/library.js';
import readerRouter from './routes/reader.js';
import dailyReviewRouter from './routes/daily-review.js';
import journalsRouter from './routes/journals.js';
import whiteboardRouter from './routes/whiteboard.js';
import graphRouter from './routes/graph.js';
import tasksRouter from './routes/tasks.js';

app.use('/api/library', libraryRouter);
app.use('/api/reader', readerRouter);
app.use('/api/daily-review', dailyReviewRouter);
app.use('/api/journals', journalsRouter);
app.use('/api/whiteboard', whiteboardRouter);
app.use('/api/graph', graphRouter);
app.use('/api/tasks', tasksRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', clients: clients.size });
});

app.get('/clients', (req, res) => {
  res.json({
    clients: Array.from(clients.values()).map((c) => ({
      deviceId: c.deviceId,
      lastSyncTime: c.lastSyncTime,
    })),
  });
});

// 初始化数据库
import { getDatabase, closeDatabase } from './db.js';
import { seedDatabase } from './routes/seed.js';

// 初始化数据库并填充示例数据（仅在开发环境）
if (process.env.NODE_ENV !== 'production') {
  const db = getDatabase();
  // 检查是否需要种子数据
  const feeds = db.getAllRssFeeds();
  if (feeds.length === 0) {
    seedDatabase();
  }
}

// 优雅关闭
process.on('SIGINT', () => {
  console.log('Shutting down gracefully...');
  closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('Shutting down gracefully...');
  closeDatabase();
  process.exit(0);
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Sync server running on port ${PORT}`);
  console.log(`WebSocket server ready at ws://localhost:${PORT}`);
  console.log(`Database initialized`);
});
