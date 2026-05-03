import React from 'react'
import { usePriceStore } from '../../store/usePriceStore'
import { ArrowUp, ArrowDown } from 'lucide-react'

const StatCard = ({ label, value, change, isPositive, suffix = "", customValue = null }) => (
  <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-5 shadow-lg market-stat-card">
    <div className="flex justify-between items-start mb-2">
      <h4 className="text-2xl font-bold text-white market-stat-value">
        {customValue ? customValue : (
          typeof value === 'number' && label.includes('Cap') || label.includes('Volume') 
            ? `$${(value / 1e12).toFixed(2)}T` 
            : typeof value === 'number' ? value.toLocaleString() : value
        )}
        {suffix}
      </h4>
      {change !== undefined && (
        <div className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded ${
          isPositive ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#EF4444]/10 text-[#EF4444]'
        }`}>
          {isPositive ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
          {Math.abs(change)}%
        </div>
      )}
    </div>
    <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">{label}</span>
  </div>
)

const MarketStatsBar = () => {
  const stats = usePriceStore(state => state.globalStats)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard 
        label="Global Market Cap" 
        value={stats.marketCap} 
        change={1.23} 
        isPositive={true} 
      />
      <StatCard 
        label="24h Volume" 
        customValue="$84.6B"
        change={2.11} 
        isPositive={false} 
      />
      <StatCard 
        label="BTC Dominance" 
        value={stats.btcDominance} 
        suffix="%" 
        change={0.3} 
        isPositive={true} 
      />
      <StatCard 
        label="Active Coins" 
        value={stats.activeCoins} 
      />
    </div>
  )
}

export default MarketStatsBar
