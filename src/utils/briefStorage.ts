export interface StoredBriefFile {
  briefId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  updatedAt: number;
  blob: Blob;
}

const DB_NAME = 'privea_brief_documents';
const DB_VERSION = 1;
const STORE_NAME = 'documents';

function openBriefDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'briefId' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadAllStoredBriefFiles(): Promise<Record<string, StoredBriefFile>> {
  try {
    const db = await openBriefDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const result: Record<string, StoredBriefFile> = {};
        for (const item of req.result as StoredBriefFile[]) {
          if (item && item.briefId) {
            result[item.briefId] = item;
          }
        }
        resolve(result);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}

export async function saveStoredBriefFile(record: StoredBriefFile): Promise<void> {
  const db = await openBriefDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(record);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function deleteStoredBriefFile(briefId: string): Promise<void> {
  const db = await openBriefDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(briefId);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
