import React, { useState, useEffect } from 'react'
import exchangeData from '../../data/exchange.json'

const OrderRow = ({ price, amount, total, type, maxTotal }) => {
  const percentage = (total / maxTotal) * 100
  const color = type === 'ask' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(16, 185, 129, 0.08)'
  const priceColor = type === 'ask' ? 'text-[#EF4444]' : 'text-[#10B981]'

  return (
    <div className="relative group cursor-pointer overflow-hidden h-8 flex items-center px-2 hover:bg-white/5 transition-colors">
      <div 
        className="absolute right-0 h-full transition-all duration-1000" 
        style={{ width: `${percentage}%`, backgroundColor: color }} 
      />
      <div className="relative w-full flex justify-between text-xs font-mono font-medium z-10">
        <span className={`${priceColor}`}>{price.toFixed(6)}</span>
        <span className="text-zinc-300">{amount.toFixed(2)}</span>
        <span className="text-zinc-500">{total.toFixed(4)}</span>
      </div>
    </div>
  )
}

const OrderBook = () => {
  const [data, setData] = useState(exchangeData.orderBook)

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate small fluctuations in the order book
      const fluctuate = (list) => list.map(item => ({
        ...item,
        amount: Math.max(0.1, item.amount + (Math.random() * 0.2 - 0.1))
      }))
      
      setData(prev => ({
        asks: fluctuate(prev.asks),
        bids: fluctuate(prev.bids)
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const maxTotalAsks = Math.max(...data.asks.map(a => a.total))
  const maxTotalBids = Math.max(...data.bids.map(b => b.total))
  const globalMax = Math.max(maxTotalAsks, maxTotalBids)

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-6 shadow-xl">
      <h3 className="text-xl font-bold text-white mb-6">Order Book</h3>
      
      <div className="grid grid-cols-2 gap-8">
        {/* Asks (Sell Orders) */}
        <div>
          <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-4 px-2">
            <span>Price (BTC)</span>
            <span>Amount (ETH)</span>
            <span>Total</span>
          </div>
          <div className="flex flex-col gap-0.5">
            {[...data.asks].reverse().map((ask, i) => (
              <OrderRow key={i} {...ask} type="ask" maxTotal={globalMax} />
            ))}
          </div>
        </div>

        {/* Bids (Buy Orders) */}
        <div>
          <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-4 px-2">
            <span>Price (BTC)</span>
            <span>Amount (ETH)</span>
            <span>Total</span>
          </div>
          <div className="flex flex-col gap-0.5">
            {data.bids.map((bid, i) => (
              <OrderRow key={i} {...bid} type="bid" maxTotal={globalMax} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center border-t border-[#1F2A40] pt-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white font-mono">0.039202</span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Spread: 0.000024 BTC</span>
        </div>
      </div>
    </div>
  )
}

export default OrderBook
