'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { fetchBlock, fetchBlockTxs } from '@/lib/api';
import { Block, Transaction } from '@/types';
import { use } from 'react';

export default function BlockDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [block, setBlock] = useState<Block | null>(null);
  const [txs, setTxs] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [blockData, txsData] = await Promise.all([
          fetchBlock(id as string),
          fetchBlockTxs(id as string)
        ]);
        setBlock(blockData);
        setTxs(txsData || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  if (loading) return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  if (!block) return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Block not found</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300">← Back to Dashboard</Link>
        </div>
        
        <div className="bg-gray-800 rounded-lg shadow-xl p-6 mb-8">
          <h1 className="text-2xl font-bold mb-6">Block #{block.height}</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Hash</p>
              <p className="font-mono text-sm break-all">{block.hash}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Parent Hash</p>
              <p className="font-mono text-sm break-all">{block.parent_hash}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Timestamp</p>
              <p>{new Date(block.timestamp).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Transactions</p>
              <p>{block.tx_count}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Gas Used</p>
              <p>{block.gas_used.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4">Transactions</h2>
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Hash</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">From</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">To</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Value</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {txs.map((tx) => (
                  <tr key={tx.hash} className="hover:bg-gray-750">
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-blue-400">
                      {tx.hash.substring(0, 10)}...
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-300">
                      {tx.from.substring(0, 10)}...
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-300">
                      {tx.to ? `${tx.to.substring(0, 10)}...` : 'Contract Creation'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {(Number(tx.value) / 1e18).toFixed(4)} ETH
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tx.status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {tx.status ? 'Success' : 'Failed'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

