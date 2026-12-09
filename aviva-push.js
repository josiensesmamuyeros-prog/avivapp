self.addEventListener('push', event => {
  let payload = {};
  try { payload = event.data?.json() ?? {}; } catch {}
  event.waitUntil(self.registration.showNotification(payload.title || 'AVIVAPP', {
    body: payload.body || 'Tienes un aviso del grupo.',
    icon: new URL('aviva-192.png', self.registration.scope).href,
    tag: payload.tag,
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const url = new URL('mas?page=avisos', self.registration.scope).href;
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const app = windows.find(client => client.url.startsWith(self.registration.scope));
    if (app) {
      await app.navigate(url);
      await app.focus();
    } else {
      await self.clients.openWindow(url);
    }
  })());
});
