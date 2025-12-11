const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export async function fetchBlocks(limit = 20, offset = 0) {
  const res = await fetch(`${API_URL}/blocks?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('Failed to fetch blocks');
  return res.json();
}

export async function fetchBlock(height: string) {
  const res = await fetch(`${API_URL}/blocks/${height}`);
  if (!res.ok) throw new Error('Failed to fetch block');
  return res.json();
}

export async function fetchBlockTxs(height: string) {
  const res = await fetch(`${API_URL}/blocks/${height}/txs`);
  if (!res.ok) throw new Error('Failed to fetch transactions');
  return res.json();
}
