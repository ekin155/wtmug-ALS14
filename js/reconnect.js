export function startReconnect(roomCode, role, attemptRejoin, ensureRoomExists, isConnected) {
  const key = role === 'guide' ? 'activeRoom' : 'joinedRoom';
  localStorage.setItem(key, roomCode);

  setInterval(async () => {
    if (isConnected()) return;
    const code = localStorage.getItem(key);
    if (!code) return;
    if (role === 'tourist') await attemptRejoin(code);
    else await ensureRoomExists(code);
  }, 5000);
}