import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function jeNapakaPreklica(napaka) {
  return axios.isCancel(napaka) || napaka?.code === 'ERR_CANCELED';
}

export function formatirajCeno(cena) {
  const numericna = Number(cena);
  if (!Number.isFinite(numericna) || numericna <= 0) {
    return 'Brezplačno';
  }
  return `${numericna} €`;
}

export async function pridobiStoritve(signal) {
  const odziv = await apiClient.get('/storitve', { signal });
  return Array.isArray(odziv.data) ? odziv.data : [];
}

export async function pridobiStoritevPoId(id, signal) {
  const odziv = await apiClient.get(`/storitve/${encodeURIComponent(id)}`, {
    signal,
  });
  return odziv.data;
}

export async function rezervirajMesto(storitev) {
  const trenutnaMesta = Math.max(0, Number(storitev.prostaMesta) || 0);
  const novoStanje = Math.max(0, trenutnaMesta - 1);

  const odziv = await apiClient.patch(
    `/storitve/${encodeURIComponent(storitev.id)}`,
    {
      prostaMesta: novoStanje,
      razpolozljivost: novoStanje > 0,
    }
  );
  return odziv.data;
}
