import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { usePriceStore } from '../../store/usePriceStore'

const MarketCapChart = () => {
  const coins = usePriceStore(state => state.coins)
  
  const chartData = [...coins]
    .sort((a, b) => b.marketCap - a.marketCap)
    .slice(0, 10)
    .map(coin => ({
      name: coin.name,
      ticker: coin.symbol,
      mcap: coin.marketCap / 1e9 // In Billions
    }))

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-6 shadow-xl">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-white">Market Cap Comparison</h3>
        <p className="text-zinc-500 text-xs mt-1">Top 10 coins by market cap</p>
      </div>

      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2A40" />
            <XAxis 
              dataKey="ticker" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 11, fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 10 }}
              tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(1)}T` : `${val}B`}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-[#1A2035] border border-[#1F2A40] p-3 rounded-lg shadow-2xl">
                      <p className="text-white font-bold text-sm mb-1">{payload[0].payload.name}</p>
                      <p className="text-[#6366F1] font-mono text-xs font-bold">
                        ${payload[0].value.toFixed(2)}B
                      </p>
                    </div>
                  )
                }
                return null
              }}
            />
            <Bar 
              dataKey="mcap" 
              fill="#6366F1" 
              radius={[4, 4, 0, 0]} 
              isAnimationActive={true}
              animationDuration={1500}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#6366F1' : '#6366F1cc'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default MarketCapChart
