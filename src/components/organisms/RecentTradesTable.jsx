import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import exchangeData from '../../data/exchange.json'

const RecentTradesTable = () => {
  const [trades, setTrades] = useState(exchangeData.trades)

  useEffect(() => {
    const interval = setInterval(() => {
      const newTrade = {
        id: Math.random().toString(36).substr(2, 9),
        time: 'Just now',
        type: Math.random() > 0.5 ? 'buy' : 'sell',
        price: 0.039200 + (Math.random() * 0.0001 - 0.00005),
        amount: Number((Math.random() * 2).toFixed(2)),
        total: Number((Math.random() * 0.1).toFixed(4))
      }
      setTrades(prev => [newTrade, ...prev.slice(0, 9)])
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-6 shadow-xl">
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold text-white">Recent Trades</h3>
          <p className="text-zinc-500 text-xs">Latest transactions on this pair</p>
        </div>
        <div className="bg-[#6366F1]/10 text-[#6366F1] px-3 py-1 rounded-full text-xs font-bold border border-[#6366F1]/20">
          ETH/BTC
        </div>
      </div>

      <div className="overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="text-zinc-500 text-[11px] uppercase font-bold tracking-wider border-b border-[#1F2A40]">
              <th className="pb-4">Time</th>
              <th className="pb-4">Type</th>
              <th className="pb-4">Price</th>
              <th className="pb-4">Amount</th>
              <th className="pb-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="relative">
            <AnimatePresence initial={false}>
              {trades.map((trade) => (
                <motion.tr
                  key={trade.id}
                  initial={{ opacity: 0, x: -20, backgroundColor: trade.type === 'buy' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' }}
                  animate={{ opacity: 1, x: 0, backgroundColor: 'transparent' }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5 }}
                  className="group border-b border-[#1F2A40]/50 hover:bg-[#1A2035] transition-all cursor-pointer"
                >
                  <td className="py-3 text-zinc-500 text-xs font-medium">{trade.time}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      trade.type === 'buy' ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#EF4444]/10 text-[#EF4444]'
                    }`}>
                      {trade.type}
                    </span>
                  </td>
                  <td className={`py-3 text-sm font-mono font-bold ${
                    trade.type === 'buy' ? 'text-[#10B981]' : 'text-[#EF4444]'
                  }`}>
                    {typeof trade.price === 'number' ? trade.price.toFixed(6) : trade.price}
                  </td>
                  <td className="py-3 text-sm text-white font-mono">{trade.amount} ETH</td>
                  <td className="py-3 text-right text-sm text-zinc-400 font-mono">{trade.total} BTC</td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default RecentTradesTable
