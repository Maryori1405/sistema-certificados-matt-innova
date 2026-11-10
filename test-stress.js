import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 15 }, // Ramp-up: sube a 15 usuarios concurrentes
    { duration: '40s', target: 30 }, // Carga sostenida: 30 usuarios concurrentes
    { duration: '15s', target: 0 },  // Ramp-down: desconexión gradual
  ],
  thresholds: {
    http_req_duration: ['p(95)<1500'], // El 95% de peticiones debe responder en menos de 1.5s
    http_req_failed: ['rate<0.01'],    // Menos del 1% de errores tolerados
  },
};

export default function () {
  // Transacción 1: Consulta pericial de certificado mediante hash criptográfico SHA-256
  const resQR = http.get(
    'https://sistema-certificados-matt-innova.vercel.app/verificar/94ecdbf6d555553f33c100dbc116946a02f701830338a99bd9abcc3b74414054'
  );
  check(resQR, {
    'QR status 200': (r) => r.status === 200,
  });

  sleep(1);

  // Transacción 2: Acceso a la vista administrativa del Dashboard
  const resDash = http.get(
    'https://sistema-certificados-matt-innova.vercel.app/admin/dashboard'
  );
  check(resDash, {
    'Dashboard status 200': (r) => r.status === 200,
  });

  sleep(1);
}