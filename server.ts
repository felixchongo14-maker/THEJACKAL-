import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const PORT = 3000;
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
const DATA_DIR = path.join(process.cwd(), 'data');
const MANIFEST_FILE = path.join(DATA_DIR, 'gallery_manifest.json');

// Ensure storage directories exist
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface StoredPhotoRecord {
  id: string;
  imageUrl: string;
  fileName: string;
  fileSize?: number;
  updatedAt: number;
  isUploaded: boolean;
}

function loadManifest(): Record<string, StoredPhotoRecord> {
  try {
    if (fs.existsSync(MANIFEST_FILE)) {
      const raw = fs.readFileSync(MANIFEST_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading gallery manifest:', err);
  }
  return {};
}

function saveManifest(manifest: Record<string, StoredPhotoRecord>): void {
  try {
    fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing gallery manifest:', err);
  }
}

function saveBase64Image(id: string, dataUrl: string, originalName?: string): { url: string; size: number } {
  let ext = 'jpg';
  let buffer: Buffer;

  const matches = dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
  if (matches && matches.length === 3) {
    const type = matches[1].toLowerCase();
    if (type.includes('png')) ext = 'png';
    else if (type.includes('webp')) ext = 'webp';
    else if (type.includes('gif')) ext = 'gif';
    else ext = 'jpg';

    buffer = Buffer.from(matches[2], 'base64');
  } else if (dataUrl.startsWith('data:')) {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx !== -1) {
      buffer = Buffer.from(dataUrl.substring(commaIdx + 1), 'base64');
    } else {
      buffer = Buffer.from(dataUrl, 'base64');
    }
  } else {
    buffer = Buffer.from(dataUrl, 'base64');
  }

  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `photo_${safeId}.${ext}`;
  const filePath = path.join(UPLOADS_DIR, filename);

  fs.writeFileSync(filePath, buffer);

  // Sync to dist/uploads if production dist folder exists
  const distUploads = path.join(process.cwd(), 'dist', 'uploads');
  if (fs.existsSync(distUploads)) {
    try {
      fs.writeFileSync(path.join(distUploads, filename), buffer);
    } catch {
      // Ignore if dist not yet built
    }
  }

  return {
    url: `/uploads/${filename}?v=${Date.now()}`,
    size: buffer.length
  };
}

async function startServer() {
  const app = express();

  // Support large photo uploads up to 50MB
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Serve permanent uploads statically
  app.use('/uploads', express.static(UPLOADS_DIR));
  const distUploads = path.join(process.cwd(), 'dist', 'uploads');
  if (fs.existsSync(distUploads)) {
    app.use('/uploads', express.static(distUploads));
  }

  // --- REST API ROUTES ---

  const ADMIN_PASSCODES = ['sally2026', 'louie2026', 'admin2026'];

  function checkAdminAuth(req: express.Request): boolean {
    const authHeader = req.headers['x-admin-key'] || req.headers['authorization'];
    if (!authHeader) return false;
    const clean = String(authHeader).replace('Bearer ', '').trim().toLowerCase();
    return ADMIN_PASSCODES.includes(clean);
  }

  // Admin Verification Route
  app.post('/api/admin/verify', (req, res) => {
    const { passcode } = req.body;
    if (passcode && ADMIN_PASSCODES.includes(String(passcode).toLowerCase().trim())) {
      return res.json({
        success: true,
        role: 'studio_admin',
        name: 'Sally Louie Photography Administrator',
        token: 'sl_admin_valid_session'
      });
    }
    return res.status(401).json({
      success: false,
      message: 'Invalid studio passcode. Access is restricted to Sally Louie studio staff.'
    });
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      storage: 'website_permanent_storage',
      timestamp: Date.now()
    });
  });

  // Storage summary info (viewable)
  app.get('/api/gallery/storage-info', (req, res) => {
    const manifest = loadManifest();
    const count = Object.keys(manifest).length;
    res.json({
      permanent: true,
      storageType: 'website_permanent_storage',
      totalStored: count,
      uploadsPath: '/uploads',
      timestamp: Date.now()
    });
  });

  // Retrieve all permanently stored gallery images (public view-only)
  app.get('/api/gallery', (req, res) => {
    const manifest = loadManifest();
    res.json({
      success: true,
      count: Object.keys(manifest).length,
      items: manifest
    });
  });

  // Upload single photo to permanent website storage (Admin restricted)
  app.post('/api/gallery/upload', (req, res) => {
    try {
      if (!checkAdminAuth(req)) {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'Only Sally Louie Photography administrators can upload photos.'
        });
      }

      const { id, dataUrl, fileName } = req.body;
      if (!id || !dataUrl) {
        return res.status(400).json({ error: 'Missing required parameters: id and dataUrl' });
      }

      let imageUrl = dataUrl;
      let size = 0;

      if (dataUrl.startsWith('data:')) {
        const result = saveBase64Image(id, dataUrl, fileName);
        imageUrl = result.url;
        size = result.size;
      }

      const manifest = loadManifest();
      const record: StoredPhotoRecord = {
        id,
        imageUrl,
        fileName: fileName || `photo_${id}.jpg`,
        fileSize: size,
        updatedAt: Date.now(),
        isUploaded: true
      };

      manifest[id] = record;
      saveManifest(manifest);

      res.json({
        success: true,
        message: 'Photo permanently saved to website storage',
        item: record
      });
    } catch (err: any) {
      console.error('Failed to save photo to permanent website storage:', err);
      res.status(500).json({ error: 'Failed to save photo permanently', details: err?.message });
    }
  });

  // Batch upload multiple photos to permanent website storage (Admin restricted)
  app.post('/api/gallery/batch-upload', (req, res) => {
    try {
      if (!checkAdminAuth(req)) {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'Only Sally Louie Photography administrators can upload photos.'
        });
      }

      const { updates } = req.body;
      if (!Array.isArray(updates)) {
        return res.status(400).json({ error: 'Updates must be an array' });
      }

      const manifest = loadManifest();
      const processed: StoredPhotoRecord[] = [];

      for (const update of updates) {
        const { id, dataUrl, fileName } = update;
        if (!id || !dataUrl) continue;

        let imageUrl = dataUrl;
        let size = 0;

        if (dataUrl.startsWith('data:')) {
          const result = saveBase64Image(id, dataUrl, fileName);
          imageUrl = result.url;
          size = result.size;
        }

        const record: StoredPhotoRecord = {
          id,
          imageUrl,
          fileName: fileName || `photo_${id}.jpg`,
          fileSize: size,
          updatedAt: Date.now(),
          isUploaded: true
        };

        manifest[id] = record;
        processed.push(record);
      }

      saveManifest(manifest);

      res.json({
        success: true,
        message: `Permanently saved ${processed.length} photos to website storage`,
        count: processed.length,
        items: manifest
      });
    } catch (err: any) {
      console.error('Batch upload error:', err);
      res.status(500).json({ error: 'Failed to batch save photos', details: err?.message });
    }
  });

  // Sync browser cached photos into permanent website storage (Admin restricted)
  app.post('/api/gallery/sync-cache', (req, res) => {
    try {
      if (!checkAdminAuth(req)) {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'Only Sally Louie Photography administrators can sync photos.'
        });
      }
      const { photos } = req.body; // Can be Record<string, string> or Array<{ id, dataUrl, fileName }>
      if (!photos) {
        return res.status(400).json({ error: 'Missing photos payload' });
      }

      const manifest = loadManifest();
      let syncedCount = 0;

      if (Array.isArray(photos)) {
        for (const item of photos) {
          if (!item.id || !item.dataUrl) continue;
          let imageUrl = item.dataUrl;
          let size = 0;

          if (item.dataUrl.startsWith('data:')) {
            const result = saveBase64Image(item.id, item.dataUrl, item.fileName);
            imageUrl = result.url;
            size = result.size;
          }

          manifest[item.id] = {
            id: item.id,
            imageUrl,
            fileName: item.fileName || `photo_${item.id}.jpg`,
            fileSize: size,
            updatedAt: Date.now(),
            isUploaded: true
          };
          syncedCount++;
        }
      } else if (typeof photos === 'object') {
        for (const [id, dataUrl] of Object.entries(photos)) {
          if (!id || typeof dataUrl !== 'string') continue;
          let imageUrl = dataUrl;
          let size = 0;

          if (dataUrl.startsWith('data:')) {
            const result = saveBase64Image(id, dataUrl);
            imageUrl = result.url;
            size = result.size;
          }

          manifest[id] = {
            id,
            imageUrl,
            fileName: `photo_${id}.jpg`,
            fileSize: size,
            updatedAt: Date.now(),
            isUploaded: true
          };
          syncedCount++;
        }
      }

      saveManifest(manifest);

      res.json({
        success: true,
        message: `Successfully migrated ${syncedCount} cached photos to permanent website storage`,
        syncedCount,
        items: manifest
      });
    } catch (err: any) {
      console.error('Cache sync error:', err);
      res.status(500).json({ error: 'Failed to sync cache to website storage', details: err?.message });
    }
  });

  // Delete / Reset photo from permanent website storage (Admin restricted)
  app.delete('/api/gallery/:id', (req, res) => {
    try {
      if (!checkAdminAuth(req)) {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'Only Sally Louie Photography administrators can remove photos.'
        });
      }

      const { id } = req.params;
      const manifest = loadManifest();

      if (manifest[id]) {
        const record = manifest[id];
        // Remove file from disk if it was stored in /uploads
        if (record.imageUrl && record.imageUrl.startsWith('/uploads/')) {
          const cleanName = record.imageUrl.split('?')[0].replace('/uploads/', '');
          const filePath = path.join(UPLOADS_DIR, cleanName);
          if (fs.existsSync(filePath)) {
            try {
              fs.unlinkSync(filePath);
            } catch {
              // ignore
            }
          }
        }
        delete manifest[id];
        saveManifest(manifest);
      }

      res.json({
        success: true,
        message: `Photo ${id} removed from permanent website storage`
      });
    } catch (err: any) {
      console.error('Delete photo error:', err);
      res.status(500).json({ error: 'Failed to delete photo', details: err?.message });
    }
  });

  // --- SEO CRAWLER ROUTES ---
  app.get('/robots.txt', (req, res) => {
    const robotsPath = path.join(process.cwd(), 'public', 'robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.type('text/plain').sendFile(robotsPath);
    } else {
      res.type('text/plain').send("User-agent: *\nAllow: /\nSitemap: https://sallylouiephotography.com/sitemap.xml\n");
    }
  });

  app.get('/sitemap.xml', (req, res) => {
    const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
      res.type('application/xml').sendFile(sitemapPath);
    } else {
      res.status(404).send('Sitemap not found');
    }
  });

  // --- VITE MIDDLEWARE / SPA SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sally Louie Photography server running permanently on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
