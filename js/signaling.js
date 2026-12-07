// CDN ile Firebase (HTML'de <script type="module"> içinde import edin)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getDatabase, ref, set, onValue } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

const firebaseConfig = {
  apiKey: "YOUR_KEY",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export async function createRoom(code) {
  await set(ref(db, `rooms/${code}`), { createdAt: Date.now(), guide: null, tourists: {} });
}

export function listenRoom(code, cb) {
  return onValue(ref(db, `rooms/${code}`), snap => cb(snap.val()));
}

export { db, ref, set, onValue };