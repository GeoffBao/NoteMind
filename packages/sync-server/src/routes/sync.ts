import { Router } from 'express';
import type { Request, Response } from 'express';

const router = Router();

// GET /api/sync/status - 获取同步状态
router.get('/status', async (req: Request, res: Response) => {
  try {
    // TODO: 从SyncManager获取真实状态
    const status = {
      lastSyncTime: Date.now() - 120000, // 2分钟前
      isSyncing: false,
      pendingOperations: 0,
      mode: 'local-only', // 'local-only' | 'syncing' | 'error'
    };

    res.json({ success: true, data: status });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to get sync status' });
  }
});

// POST /api/sync/trigger - 手动触发同步
router.post('/trigger', async (req: Request, res: Response) => {
  try {
    // TODO: 调用SyncManager.manualSync()
    res.json({ success: true, message: 'Sync triggered' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to trigger sync' });
  }
});

export default router;
