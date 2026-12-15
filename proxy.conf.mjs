/**
 * Proxy de desarrollo: ng serve (:4200) → Django (:8000).
 *
 * El backend identifica la empresa por el host de la solicitud, así que:
 *   - http://<empresa>.omegasm.com.ar:4200 → se reenvía con ese mismo host
 *     (agregar "127.0.0.1 <empresa>.omegasm.com.ar" en /etc/hosts).
 *   - http://localhost:4200 → no identifica ninguna empresa; se usa la de
 *     OMEGA_TENANT_HOST (por defecto Reyser).
 */
const EMPRESA_LOCAL = process.env.OMEGA_TENANT_HOST || 'reyser.omegasm.com.ar';
const SIN_EMPRESA = new Set(['localhost', '127.0.0.1', '[::1]']);

export default {
  '/api': {
    target: 'http://127.0.0.1:8000',
    secure: false,
    changeOrigin: false,
    configure: (proxy) => {
      proxy.on('proxyReq', (proxyReq, req) => {
        const host = (req.headers.host || '').replace(/:\d+$/, '');
        if (SIN_EMPRESA.has(host)) {
          proxyReq.setHeader('Host', EMPRESA_LOCAL);
        }
      });
    },
  },
};
