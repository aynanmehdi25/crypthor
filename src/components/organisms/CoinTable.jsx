import React, { useState, useMemo } from 'react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { ChevronUp, ChevronDown, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { usePriceStore } from '../../store/usePriceStore'
import CoinIcon from '../atoms/CoinIcon'
import PriceTick from '../atoms/PriceTick'

const Sparkline = ({ data, color }) => (
  <div className="w-[80px] h-[36px]">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data.map(v => ({ v }))}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
)

const CoinTable = ({ searchQuery, activeCategory }) => {
  const coins = usePriceStore(state => state.coins)
  const [sortConfig, setSortConfig] = useState({ key: 'marketCap', direction: 'desc' })
  const [currentPage, setCurrentPage] = useState(1)
  const [watchlist, setWatchlist] = useState(new Set())
  const rowsPerPage = 15

  const toggleWatchlist = (id) => {
    const newWatchlist = new Set(watchlist)
    if (newWatchlist.has(id)) newWatchlist.delete(id)
    else newWatchlist.add(id)
    setWatchlist(newWatchlist)
  }

  const handleSort = (key) => {
    let direction = 'desc'
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc'
    }
    setSortConfig({ key, direction })
  }

  const filteredCoins = useMemo(() => {
    return coins.filter(coin => {
      const matchesSearch = coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = activeCategory === 'All' || coin.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [coins, searchQuery, activeCategory])

  const sortedCoins = useMemo(() => {
    const sortableItems = [...filteredCoins]
    sortableItems.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1
      return 0
    })
    return sortableItems
  }, [filteredCoins, sortConfig])

  const paginatedCoins = sortedCoins.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] shadow-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-zinc-500 text-[11px] uppercase font-bold tracking-wider border-b border-[#1F2A40]">
              <th className="p-5 font-bold">#</th>
              <th className="p-5 font-bold">Name</th>
              <th className="p-5 font-bold text-right cursor-pointer group" onClick={() => handleSort('price')}>
                <div className="flex items-center justify-end gap-1">
                  Price (USD) {sortConfig.key === 'price' && (sortConfig.direction === 'asc' ? <ChevronUp size={14}/> : <ChevronDown size={14}/>)}
                </div>
              </th>
              <th className="p-5 font-bold text-right">1h %</th>
              <th className="p-5 font-bold text-right cursor-pointer group" onClick={() => handleSort('ch24h')}>
                <div className="flex items-center justify-end gap-1">
                  24h % {sortConfig.key === 'ch24h' && (sortConfig.direction === 'asc' ? <ChevronUp size={14}/> : <ChevronDown size={14}/>)}
                </div>
              </th>
              <th className="p-5 font-bold text-right">7d %</th>
              <th className="p-5 font-bold text-right cursor-pointer group" onClick={() => handleSort('marketCap')}>
                <div className="flex items-center justify-end gap-1">
                  Market Cap {sortConfig.key === 'marketCap' && (sortConfig.direction === 'asc' ? <ChevronUp size={14}/> : <ChevronDown size={14}/>)}
                </div>
              </th>
              <th className="p-5 font-bold text-right cursor-pointer group" onClick={() => handleSort('volume')}>
                <div className="flex items-center justify-end gap-1">
                  Volume {sortConfig.key === 'volume' && (sortConfig.direction === 'asc' ? <ChevronUp size={14}/> : <ChevronDown size={14}/>)}
                </div>
              </th>
              <th className="p-5 font-bold text-right">Circulating Supply</th>
              <th className="p-5 font-bold text-center">Last 7 Days</th>
              <th className="p-5"></th>
            </tr>
          </thead>
          <tbody>
            {paginatedCoins.map((coin, i) => (
              <tr key={coin.id} className="group border-b border-[#1F2A40]/50 hover:bg-[#1A2035] transition-all duration-200">
                <td className="p-5 text-zinc-500 text-xs font-mono">{(currentPage - 1) * rowsPerPage + i + 1}</td>
                <td className="p-5">
                  <div className="flex items-center gap-3">
                    <CoinIcon symbol={coin.symbol} className="w-9 h-9" />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white group-hover:text-[#6366F1] transition-colors">{coin.name}</span>
                      <span className="text-[10px] text-zinc-500 font-bold uppercase">{coin.symbol}</span>
                    </div>
                  </div>
                </td>
                <td className="p-5 text-right">
                  <PriceTick value={coin.price} className="text-sm font-bold text-white font-mono" />
                </td>
                <td className="p-5 text-right">
                  <span className={`text-sm font-bold ${coin.ch1h >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                    {coin.ch1h >= 0 ? '▲' : '▼'} {Math.abs(coin.ch1h)}%
                  </span>
                </td>
                <td className="p-5 text-right">
                  <span className={`text-sm font-bold ${coin.ch24h >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                    {coin.ch24h >= 0 ? '▲' : '▼'} {Math.abs(coin.ch24h)}%
                  </span>
                </td>
                <td className="p-5 text-right">
                  <span className={`text-sm font-bold ${coin.ch7d >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                    {coin.ch7d >= 0 ? '▲' : '▼'} {Math.abs(coin.ch7d)}%
                  </span>
                </td>
                <td className="p-5 text-right text-sm font-medium text-zinc-300 font-mono">{coin.mcapShorthand}</td>
                <td className="p-5 text-right text-sm font-medium text-zinc-300 font-mono">{coin.volShorthand}</td>
                <td className="p-5 text-right text-xs font-bold text-zinc-400 font-mono">{coin.supply}</td>
                <td className="p-5">
                  <div className="flex justify-center">
                    <Sparkline data={coin.spark} color={coin.ch7d >= 0 ? '#10B981' : '#EF4444'} />
                  </div>
                </td>
                <td className="p-5 text-right">
                  <button onClick={() => toggleWatchlist(coin.id)} className="text-zinc-600 hover:text-yellow-500 transition-colors">
                    <Star size={18} fill={watchlist.has(coin.id) ? '#EAB308' : 'none'} className={watchlist.has(coin.id) ? 'text-yellow-500' : ''} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-5 border-t border-[#1F2A40] flex justify-between items-center bg-[#111827]/50">
        <span className="text-zinc-500 text-xs font-medium">
          Showing {(currentPage - 1) * rowsPerPage + 1}–{Math.min(currentPage * rowsPerPage, filteredCoins.length)} of {filteredCoins.length} coins
        </span>
        <div className="flex gap-2">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            className="p-2 rounded-lg border border-[#1F2A40] text-zinc-400 hover:bg-[#1F2A40] disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            disabled={currentPage * rowsPerPage >= filteredCoins.length}
            onClick={() => setCurrentPage(p => p + 1)}
            className="p-2 rounded-lg border border-[#1F2A40] text-zinc-400 hover:bg-[#1F2A40] disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CoinTable
