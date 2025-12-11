export interface Block {
  height: number;
  hash: string;
  parent_hash: string;
  timestamp: string;
  tx_count: number;
  gas_used: number;
  created_at: string;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  fee: string;
  block_height: number;
  status: boolean;
  timestamp: string;
}

