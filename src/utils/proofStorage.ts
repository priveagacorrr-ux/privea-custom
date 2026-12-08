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
const FALLBACK_STORAGE_KEY = 'privea_proof_archive_fallback_v1';

interface FallbackStoredRecord {
  id: string;
  category: ProofCategory;
  fileName: string;
  fileType: string;
  fileSize: number;
  createdAt: number;
  dataUrl: string;
}

function normalizeMimeType(fileType: string, fileName: string): string {
  const lowerType = fileType.toLowerCase();
  if (lowerType === 'image/png' || lowerType === 'image/x-png') {
    return 'image/png';
  }
  if (lowerType === 'image/jpeg' || lowerType === 'image/pjpeg' || lowerType === 'image/jpg') {
    return 'image/jpeg';
  }
  return /\.png$/i.test(fileName) ? 'image/png' : 'image/jpeg';
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read image data'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read image data'));
    reader.readAsDataURL(blob);
  });
}

function dataUrlToBlob(dataUrl: string, fallbackType: string): Blob {
  const [header, base64 = ''] = dataUrl.split(',');
  const mimeMatch = header?.match(/data:([^;]+);base64/i);
  const mimeType = mimeMatch?.[1] || fallbackType || 'image/png';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

function readFallbackItems(): StoredProofItem[] {
  try {
    const raw = window.localStorage.getItem(FALLBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as FallbackStoredRecord[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => ({
        id: entry.id,
        category: entry.category,
        fileName: entry.fileName,
        fileType: normalizeMimeType(entry.fileType, entry.fileName),
        fileSize: entry.fileSize,
        createdAt: entry.createdAt,
        blob: dataUrlToBlob(entry.dataUrl, entry.fileType),
      }))
      .sort((a, b) => a.createdAt - b.createdAt);
  } catch {
    return [];
  }
}

function writeFallbackItem(item: StoredProofItem, dataUrl: string): void {
  try {
    const raw = window.localStorage.getItem(FALLBACK_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as FallbackStoredRecord[]) : [];
    const filtered = Array.isArray(parsed)
      ? parsed.filter((entry) => entry.category !== item.category && entry.id !== item.id)
      : [];
    filtered.push({
      id: item.id,
      category: item.category,
      fileName: item.fileName,
      fileType: normalizeMimeType(item.fileType, item.fileName),
      fileSize: item.fileSize,
      createdAt: item.createdAt,
      dataUrl,
    });
    window.localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(filtered));
  } catch {
    // ignore localStorage quota/privacy errors
  }
}

function removeFallbackItem(id: string): void {
  try {
    const raw = window.localStorage.getItem(FALLBACK_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as FallbackStoredRecord[];
    if (!Array.isArray(parsed)) return;
    const filtered = parsed.filter((entry) => entry.id !== id);
    window.localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(filtered));
  } catch {
    // ignore storage errors
  }
}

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
  let idbItems: StoredProofItem[] = [];
  try {
    const db = await openProofDb();
    idbItems = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const rawItems = (req.result as RawStoredProofRecord[]) ?? [];
        const items: StoredProofItem[] = rawItems
          .map((entry) => {
            const mimeType = normalizeMimeType(entry.fileType, entry.fileName);
            const blob = entry.buffer
              ? new Blob([entry.buffer], {
                  type: mimeType,
                })
              : entry.blob;

            if (!blob) return null;
            return {
              id: entry.id,
              category: entry.category,
              fileName: entry.fileName,
              fileType: mimeType,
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
    idbItems = [];
  }

  const fallbackItems = readFallbackItems();
  const merged = new Map<string, StoredProofItem>();
  for (const item of [...fallbackItems, ...idbItems]) {
    merged.set(item.id, item);
  }
  return Array.from(merged.values()).sort((a, b) => a.createdAt - b.createdAt);
}

export async function saveProofItem(item: StoredProofItem): Promise<void> {
  const mimeType = normalizeMimeType(item.fileType, item.fileName);
  let savedToIdb = false;

  try {
    const buffer = await item.blob.arrayBuffer();
    const db = await openProofDb();

    const record: RawStoredProofRecord = {
      id: item.id,
      category: item.category,
      fileName: item.fileName,
      fileType: mimeType,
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
    savedToIdb = true;
  } catch {
    savedToIdb = false;
  }

  if (item.fileSize <= 2 * 1024 * 1024 || !savedToIdb) {
    try {
      const dataUrl = await blobToDataUrl(item.blob);
      writeFallbackItem(item, dataUrl);
    } catch {
      if (!savedToIdb) {
        throw new Error('Unable to save proof image');
      }
    }
  }
}

export async function deleteProofItem(id: string): Promise<void> {
  removeFallbackItem(id);

  try {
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
  } catch {
    // fallback already cleared
  }
}

export function formatProofFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
