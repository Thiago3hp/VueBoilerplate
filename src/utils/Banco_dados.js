const DB_NAME = 'app-db';
const DB_VERSION = 1;
const STORE_NAME = 'notes';

async function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
export async function getNote(key) {
  if (!key) return '';
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const r = store.get(key);
    r.onsuccess = () => resolve(r.result ?? '');
    r.onerror = () => reject(r.error);
  });
}
export async function saveNote(key,value) {
  if (!key) return;
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const r = store.put(value,key);
    r.onsuccess = () => resolve();
    r.onerror = () => reject(r.error);
  });
}
export function getItems() {
  try {
    const items = localStorage.getItem('tabela_items');
    return items ? JSON.parse(items) : [];
  } catch (e) {
    console.error('Erro ao carregar itens:', e);
    return [];
  }
}
export function saveItems(items) {
  try {
    localStorage.setItem('tabela_items', JSON.stringify(items));
  } catch (e) {
    console.error('Erro ao salvar itens:', e);
  }
}
