export function startLocationLoop(sendFn, intervalMs = 30000) {
  let last = null;
  const watcher = navigator.geolocation.watchPosition(
    pos => { last = { lat: pos.coords.latitude, lng: pos.coords.longitude, t: Date.now() }; },
    err => console.error('geo error:', err),
    { enableHighAccuracy: true }
  );
  const timer = setInterval(() => { if (last) sendFn(last); }, intervalMs);
  return () => { navigator.geolocation.clearWatch(watcher); clearInterval(timer); };
}