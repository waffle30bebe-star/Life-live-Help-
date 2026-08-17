// Helper to register the Service Worker for offline emergency readiness

export function registerServiceWorker(onSuccess?: () => void, onUpdate?: () => void) {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('[SW] Service Worker registrado con éxito:', registration.scope);
          if (onSuccess) onSuccess();

          registration.onupdatefound = () => {
            const installingWorker = registration.installing;
            if (installingWorker == null) return;
            installingWorker.onstatechange = () => {
              if (installingWorker.state === 'installed') {
                if (navigator.serviceWorker.controller) {
                  console.log('[SW] Nueva versión disponible');
                  if (onUpdate) onUpdate();
                } else {
                  console.log('[SW] Contenido disponible offline para emergencias');
                  if (onSuccess) onSuccess();
                }
              }
            };
          };
        })
        .catch((error) => {
          console.warn('[SW] Error al registrar el Service Worker:', error);
        });
    });
  } else if ('serviceWorker' in navigator) {
    // Also register in dev/preview environment if supported
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => console.log('[SW] Service Worker listo (dev/preview):', reg.scope))
        .catch((err) => console.warn('[SW] Registro SW omitido en dev:', err));
    });
  }
}
