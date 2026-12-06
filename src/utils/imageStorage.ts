// Multi-tier storage architecture for Sally Louie Photography:
// 1. PRIMARY: Website Server Permanent File & Manifest Storage (/uploads/* & /api/gallery)
// 2. SECONDARY / RESILIENCE CACHE: Client IndexedDB & localStorage

const DB_NAME = 'SallyLouiePhotographyDB';
const DB_VERSION = 1;
const STORE_NAME = 'authentic_gallery_images';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported in this environment'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

export interface ServerGalleryItem {
  id: string;
  imageUrl: string;
  fileName: string;
  fileSize?: number;
  updatedAt: number;
  isUploaded: boolean;
}

// --- LOCAL INDEXEDDB & LOCALSTORAGE BACKUP UTILITIES ---

export async function saveImageToDB(id: string, dataUrl: string, fileName?: string): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const item = {
        id,
        dataUrl,
        fileName: fileName || `photo_${id}.jpg`,
        updatedAt: Date.now(),
      };
      const req = store.put(item);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (error) {
    try {
      localStorage.setItem(`sl_photo_${id}`, dataUrl);
    } catch {
      // Storage quota or unavailable
    }
  }
}

export async function getImageFromDB(id: string): Promise<string | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        if (req.result && req.result.dataUrl) {
          resolve(req.result.dataUrl);
        } else {
          const fallback = localStorage.getItem(`sl_photo_${id}`);
          resolve(fallback);
        }
      };
      req.onerror = () => {
        const fallback = localStorage.getItem(`sl_photo_${id}`);
        resolve(fallback);
      };
    });
  } catch {
    const fallback = typeof window !== 'undefined' ? localStorage.getItem(`sl_photo_${id}`) : null;
    return fallback;
  }
}

export async function getAllImagesFromDB(): Promise<Record<string, string>> {
  try {
    const db = await openDB();
    const idbPromise = new Promise<Record<string, string>>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const result: Record<string, string> = {};
        if (Array.isArray(req.result)) {
          req.result.forEach((item) => {
            if (item.id && item.dataUrl) {
              result[item.id] = item.dataUrl;
            }
          });
        }
        resolve(result);
      };
      req.onerror = () => resolve({});
    });

    const idbResult = await idbPromise;

    // Merge with any items in localStorage
    if (typeof window !== 'undefined') {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('sl_photo_')) {
            const id = key.replace('sl_photo_', '');
            if (!idbResult[id]) {
              const val = localStorage.getItem(key);
              if (val) idbResult[id] = val;
            }
          }
        }
      } catch {
        // ignore
      }
    }

    return idbResult;
  } catch {
    // Fallback solely to localStorage
    const result: Record<string, string> = {};
    if (typeof window !== 'undefined') {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('sl_photo_')) {
            const id = key.replace('sl_photo_', '');
            const val = localStorage.getItem(key);
            if (val) result[id] = val;
          }
        }
      } catch {
        // ignore
      }
    }
    return result;
  }
}

export async function deleteImageFromDB(id: string): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);
      tx.oncomplete = () => {
        try {
          localStorage.removeItem(`sl_photo_${id}`);
        } catch {
          // ignore
        }
        resolve();
      };
      tx.onerror = () => resolve();
    });
  } catch {
    try {
      localStorage.removeItem(`sl_photo_${id}`);
    } catch {
      // ignore
    }
  }
}

// --- WEBSITE SERVER STORAGE PERMANENT API ---

/**
 * Loads all permanently stored photos directly from the website server backend
 */
export async function fetchPermanentGalleryFromServer(): Promise<Record<string, ServerGalleryItem>> {
  try {
    const res = await fetch('/api/gallery');
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return data.items || {};
  } catch (err) {
    console.warn('Could not fetch from website server gallery:', err);
    return {};
  }
}

function getAdminHeaders(): HeadersInit {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (typeof window !== 'undefined') {
    const key = localStorage.getItem('sl_admin_passcode') || 'sally2026';
    headers['x-admin-key'] = key;
  }
  return headers;
}

export function isStudioAdmin(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('sl_admin_session') === 'true';
}

export function setStudioAdmin(status: boolean, passcode?: string): void {
  if (typeof window === 'undefined') return;
  if (status) {
    localStorage.setItem('sl_admin_session', 'true');
    if (passcode) localStorage.setItem('sl_admin_passcode', passcode);
  } else {
    localStorage.removeItem('sl_admin_session');
    localStorage.removeItem('sl_admin_passcode');
  }
}

/**
 * Saves a photo permanently to website storage (disk file + JSON manifest)
 * Also saves to local IndexedDB as resilient cache
 */
export async function saveImagePermanently(
  id: string,
  dataUrl: string,
  fileName?: string
): Promise<string> {
  // Always write to local DB first for instant reactivity
  await saveImageToDB(id, dataUrl, fileName);

  try {
    const res = await fetch('/api/gallery/upload', {
      method: 'POST',
      headers: getAdminHeaders(),
      body: JSON.stringify({ id, dataUrl, fileName }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.item && data.item.imageUrl) {
        return data.item.imageUrl;
      }
    } else {
      console.warn('Server upload returned status', res.status);
    }
  } catch (err) {
    console.error('Failed to save image to server storage:', err);
  }

  return dataUrl;
}

/**
 * Batch saves multiple photos permanently to website storage
 */
export async function batchSaveImagesPermanently(
  updates: { id: string; dataUrl: string; fileName?: string }[]
): Promise<Record<string, string>> {
  // Write to local DB first
  for (const u of updates) {
    saveImageToDB(u.id, u.dataUrl, u.fileName).catch(() => {});
  }

  const urlMap: Record<string, string> = {};
  updates.forEach((u) => {
    urlMap[u.id] = u.dataUrl;
  });

  try {
    const res = await fetch('/api/gallery/batch-upload', {
      method: 'POST',
      headers: getAdminHeaders(),
      body: JSON.stringify({ updates }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.items) {
        for (const [key, val] of Object.entries<ServerGalleryItem>(data.items)) {
          urlMap[key] = val.imageUrl;
        }
      }
    }
  } catch (err) {
    console.error('Failed batch upload to server:', err);
  }

  return urlMap;
}

/**
 * Migrates and syncs all browser cached (IndexedDB / localStorage) photos to website server permanent storage
 * This ensures photos previously uploaded by the user are permanently locked into the website files
 */
export async function syncBrowserCacheToServer(): Promise<{
  syncedCount: number;
  serverItems: Record<string, ServerGalleryItem>;
}> {
  try {
    const cachedImages = await getAllImagesFromDB();
    const cachedEntries = Object.entries(cachedImages);

    if (cachedEntries.length === 0) {
      const serverItems = await fetchPermanentGalleryFromServer();
      return { syncedCount: 0, serverItems };
    }

    const payload = cachedEntries.map(([id, dataUrl]) => ({
      id,
      dataUrl,
      fileName: `photo_${id}.jpg`
    }));

    const res = await fetch('/api/gallery/sync-cache', {
      method: 'POST',
      headers: getAdminHeaders(),
      body: JSON.stringify({ photos: payload }),
    });

    if (res.ok) {
      const data = await res.json();
      return {
        syncedCount: data.syncedCount || payload.length,
        serverItems: data.items || {}
      };
    }
  } catch (err) {
    console.error('Failed to sync browser cache to website storage:', err);
  }

  const serverItems = await fetchPermanentGalleryFromServer();
  return { syncedCount: 0, serverItems };
}

/**
 * Removes photo from permanent website storage and local backup
 */
export async function deleteImagePermanently(id: string): Promise<void> {
  await deleteImageFromDB(id);
  try {
    await fetch(`/api/gallery/${id}`, {
      method: 'DELETE',
      headers: getAdminHeaders()
    });
  } catch (err) {
    console.error('Failed deleting photo from website storage:', err);
  }
}

/**
 * Checks server permanent storage status and file count
 */
export async function getWebsiteStorageInfo(): Promise<{
  permanent: boolean;
  totalStored: number;
  storageType: string;
} | null> {
  try {
    const res = await fetch('/api/gallery/storage-info');
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // server not reachable or offline
  }
  return null;
}
