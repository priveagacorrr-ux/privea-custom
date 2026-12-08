export type ProofCategory = 'logo' | 'kemasan' | 'stiker';

export interface StoredProofItem {
  id: string;
  category: ProofCategory;
  fileName: string;
  fileType: string;
  fileSize: number;
  createdAt: number;
  blob: Blob;
}

interface RawStoredProofRecord {
  id: string;
  category: ProofCategory;
  fileName: string;
  fileType: string;
  fileSize: number;
  createdAt: number;
  buffer?: ArrayBuffer;
  blob?: Blob;
}

const DB_NAME = 'privea_proof_archive';
const DB_VERSION = 1;
const STORE_NAME = 'proofs';

function openProofDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadAllProofItems(): Promise<StoredProofItem[]> {
  try {
    const db = await openProofDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const rawItems = (req.result as RawStoredProofRecord[]) ?? [];
        const items: StoredProofItem[] = rawItems
          .map((entry) => {
            const blob = entry.buffer
              ? new Blob([entry.buffer], {
                  type: entry.fileType || 'application/octet-stream',
                })
              : entry.blob;

            if (!blob) return null;
            return {
              id: entry.id,
              category: entry.category,
              fileName: entry.fileName,
              fileType: entry.fileType,
              fileSize: entry.fileSize,
              createdAt: entry.createdAt,
              blob,
            };
          })
          .filter((item): item is StoredProofItem => item !== null);

        items.sort((a, b) => a.createdAt - b.createdAt);
        resolve(items);
      };
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
      tx.onabort = () => db.close();
    });
  } catch {
    return [];
  }
}

export async function saveProofItem(item: StoredProofItem): Promise<void> {
  const buffer = await item.blob.arrayBuffer();
  const db = await openProofDb();

  const record: RawStoredProofRecord = {
    id: item.id,
    category: item.category,
    fileName: item.fileName,
    fileType: item.fileType,
    fileSize: item.fileSize,
    createdAt: item.createdAt,
    buffer,
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
    tx.onabort = () => {
      db.close();
      reject(tx.error ?? new Error('Transaction aborted'));
    };
  });
}

export async function deleteProofItem(id: string): Promise<void> {
  const db = await openProofDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
    tx.onabort = () => {
      db.close();
      reject(tx.error ?? new Error('Transaction aborted'));
    };
  });
}

export function formatProofFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
