import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, TrendingDown, MoreHorizontal, Filter, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

const MARKET_DATA = {
  Top: [
    { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 65420.12, change1h: 0.24, change24h: 2.45, change7d: 5.12, marketCap: '1.2T', volume: '32B', data: [62000, 63500, 63000, 64200, 65420] },
    { id: 2, name: 'Ethereum', symbol: 'ETH', price: 3450.45, change1h: -0.12, change24h: 1.84, change7d: 3.25, marketCap: '412B', volume: '18B', data: [3200, 3350, 3400, 3380, 3450] },
    { id: 3, name: 'Solana', symbol: 'SOL', price: 145.82, change1h: 1.45, change24h: 6.21, change7d: 12.45, marketCap: '64B', volume: '4.2B', data: [120, 135, 130, 142, 145] },
    { id: 4, name: 'BNB', symbol: 'BNB', price: 584.20, change1h: 0.05, change24h: 0.89, change7d: -1.24, marketCap: '88B', volume: '1.8B', data: [590, 580, 585, 582, 584] },
    { id: 5, name: 'Cardano', symbol: 'ADA', price: 0.45, change1h: -0.45, change24h: -1.12, change7d: -4.25, marketCap: '16B', volume: '450M', data: [0.48, 0.47, 0.46, 0.45, 0.45] }
  ],
  Trending: [
    { id: 6, name: 'Avalanche', symbol: 'AVAX', price: 34.12, change1h: 2.12, change24h: 8.45, change7d: 15.24, marketCap: '12B', volume: '850M', data: [28, 30, 32, 31, 34] },
    { id: 7, name: 'Polygon', symbol: 'MATIC', price: 0.72, change1h: 1.05, change24h: 4.12, change7d: 2.45, marketCap: '7B', volume: '320M', data: [0.68, 0.69, 0.71, 0.70, 0.72] },
    { id: 8, name: 'Chainlink', symbol: 'LINK', price: 14.25, change1h: 0.45, change24h: 3.25, change7d: 8.12, marketCap: '8B', volume: '412M', data: [12, 13, 13.5, 14, 14.2] },
    { id: 9, name: 'Polkadot', symbol: 'DOT', price: 6.84, change1h: 0.12, change24h: 2.84, change7d: 1.12, marketCap: '9B', volume: '210M', data: [6.5, 6.6, 6.7, 6.7, 6.8] },
    { id: 3, name: 'Solana', symbol: 'SOL', price: 145.82, change1h: 1.45, change24h: 6.21, change7d: 12.45, marketCap: '64B', volume: '4.2B', data: [120, 135, 130, 142, 145] }
  ],
  'Most Visited': [
    { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 65420.12, change1h: 0.24, change24h: 2.45, change7d: 5.12, marketCap: '1.2T', volume: '32B', data: [62000, 63500, 63000, 64200, 65420] },
    { id: 2, name: 'Ethereum', symbol: 'ETH', price: 3450.45, change1h: -0.12, change24h: 1.84, change7d: 3.25, marketCap: '412B', volume: '18B', data: [3200, 3350, 3400, 3380, 3450] },
    { id: 10, name: 'Dogecoin', symbol: 'DOGE', price: 0.15, change1h: 2.45, change24h: 12.45, change7d: 25.12, marketCap: '22B', volume: '2.1B', data: [0.12, 0.13, 0.14, 0.14, 0.15] },
    { id: 11, name: 'Ripple', symbol: 'XRP', price: 0.48, change1h: -0.12, change24h: 0.45, change7d: -2.12, marketCap: '26B', volume: '1.2B', data: [0.49, 0.48, 0.48, 0.48, 0.48] },
    { id: 4, name: 'BNB', symbol: 'BNB', price: 584.20, change1h: 0.05, change24h: 0.89, change7d: -1.24, marketCap: '88B', volume: '1.8B', data: [590, 580, 585, 582, 584] }
  ]
}

const MarketPreviewTable = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Top')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [sortOption, setSortOption] = useState(null)
  const filterRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) setIsFilterOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const getSortedData = () => {
    let data = [...MARKET_DATA[activeTab]]
    if (!sortOption) return data
    
    switch(sortOption) {
      case 'priceHigh': return data.sort((a, b) => b.price - a.price)
      case 'priceLow': return data.sort((a, b) => a.price - b.price)
      case 'gainers': return data.sort((a, b) => b.change24h - a.change24h)
      case 'losers': return data.sort((a, b) => a.change24h - b.change24h)
      default: return data
    }
  }

  const sortedData = getSortedData()

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[16px] p-6 shadow-xl w-full flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-6">
          {['Top', 'Trending', 'Most Visited'].map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setSortOption(null); }}
              className={`text-sm font-bold pb-2 transition-all border-b-2 ${
                activeTab === tab ? 'text-white border-[#6366F1]' : 'text-zinc-500 border-transparent hover:text-zinc-300'
              }`}
            >
              {tab}
            </button>
          ))}
          
          <div className="relative" ref={filterRef}>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="p-1.5 bg-[#1A2035] border border-[#1F2A40] rounded-lg text-zinc-400 hover:text-white hover:border-[#6366F1] transition-all"
            >
              <Filter size={16} />
            </button>
            
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute left-0 mt-2 w-[200px] bg-[#1A2035] border border-[#1F2A40] rounded-[10px] py-2 shadow-2xl z-[100]"
                >
                  {[
                    { id: 'priceHigh', label: 'Price: High to Low' },
                    { id: 'priceLow', label: 'Price: Low to High' },
                    { id: 'gainers', label: '24H Gainers' },
                    { id: 'losers', label: '24H Losers' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => { setSortOption(opt.id); setIsFilterOpen(false); }}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold text-zinc-400 hover:text-white hover:bg-[#6366F1]/20 transition-all text-left"
                    >
                      {opt.label}
                      {sortOption === opt.id && <Check size={14} className="text-[#6366F1]" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button 
          onClick={() => navigate('/market')}
          className="text-sm font-bold text-[#6366F1] hover:text-[#818cf8] transition-all flex items-center gap-1 group"
        >
          View All <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-[#1F2A40]">
              <th className="pb-4 font-bold">Asset</th>
              <th className="pb-4 font-bold">Price</th>
              <th className="pb-4 font-bold">1H</th>
              <th className="pb-4 font-bold">24H</th>
              <th className="pb-4 font-bold">7D</th>
              <th className="pb-4 font-bold">Market Cap</th>
              <th className="pb-4 font-bold">Last 7 Days</th>
              <th className="pb-4 font-bold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1F2A40]">
            {sortedData.map((coin) => (
              <tr key={coin.id} className="group hover:bg-[#1A2035]/50 transition-all">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-[#6366F1] font-bold text-xs border border-indigo-500/20">
                      {coin.symbol[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-none mb-1">{coin.name}</p>
                      <p className="text-[10px] font-bold text-zinc-500">{coin.symbol}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-sm font-bold text-white">${coin.price.toLocaleString()}</td>
                <td className={`py-4 text-sm font-bold ${coin.change1h >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                  {coin.change1h >= 0 ? '+' : ''}{coin.change1h}%
                </td>
                <td className={`py-4 text-sm font-bold ${coin.change24h >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                  {coin.change24h >= 0 ? '+' : ''}{coin.change24h}%
                </td>
                <td className={`py-4 text-sm font-bold ${coin.change7d >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                  {coin.change7d >= 0 ? '+' : ''}{coin.change7d}%
                </td>
                <td className="py-4 text-sm font-bold text-zinc-300">{coin.marketCap}</td>
                <td className="py-4 min-w-[100px]">
                  <div className="h-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={coin.data.map((val, idx) => ({ idx, val }))}>
                        <Line 
                          type="monotone" 
                          dataKey="val" 
                          stroke={coin.change7d >= 0 ? '#10B981' : '#EF4444'} 
                          strokeWidth={2} 
                          dot={false} 
                          className="sparkline-draw"
                          style={{ animationDelay: `${sortedData.indexOf(coin) * 0.15}s` }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </td>
                <td className="py-4 text-right">
                  <button className="p-2 text-zinc-500 hover:text-white transition-all">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MarketPreviewTable
