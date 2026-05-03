import React, { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ChevronDown } from 'lucide-react'

const MOCK_DATA = {
  '1H': [
    { name: '12:00', value: 3200 },
    { name: '12:10', value: 3400 },
    { name: '12:20', value: 3100 },
    { name: '12:30', value: 3800 },
    { name: '12:40', value: 3600 },
    { name: '12:50', value: 4200 },
    { name: '13:00', value: 4000 },
  ],
  '1D': [
    { name: '6AM', value: 3000 },
    { name: '9AM', value: 3500 },
    { name: '12PM', value: 3200 },
    { name: '3PM', value: 4100 },
    { name: '6PM', value: 3800 },
    { name: '9PM', value: 4800 },
    { name: '12AM', value: 4500 },
  ],
  '1W': [
    { name: 'Mon', value: 2800 },
    { name: 'Tue', value: 3600 },
    { name: 'Wed', value: 3200 },
    { name: 'Thu', value: 4500 },
    { name: 'Fri', value: 4200 },
    { name: 'Sat', value: 5200 },
    { name: 'Sun', value: 4900 },
  ],
  '1M': [
    { name: 'Week 1', value: 2500 },
    { name: 'Week 2', value: 3800 },
    { name: 'Week 3', value: 3400 },
    { name: 'Week 4', value: 4800 },
  ],
  '1Y': [
    { name: 'Jan', value: 2000 },
    { name: 'Feb', value: 2400 },
    { name: 'Mar', value: 2100 },
    { name: 'Apr', value: 2800 },
    { name: 'May', value: 2600 },
    { name: 'Jun', value: 3200 },
    { name: 'Jul', value: 3000 },
    { name: 'Aug', value: 3800 },
    { name: 'Sep', value: 3500 },
    { name: 'Oct', value: 4200 },
    { name: 'Nov', value: 4000 },
    { name: 'Dec', value: 4800 },
  ]
}

const AssetsPerformanceChart = () => {
  const [timeframe, setTimeframe] = useState('1W')
  const [selectedAsset, setSelectedAsset] = useState('All Assets')

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-6 shadow-xl flex flex-col h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h3 className="text-white font-bold text-lg">Assets Performance</h3>
          <p className="text-zinc-500 text-sm">Portfolio performance over time</p>
        </div>
        
        <div className="flex items-center gap-4 bg-[#1A2035] p-1 rounded-lg border border-[#1F2A40]">
          {['1H', '1D', '1W', '1M', '1Y'].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                timeframe === t 
                  ? 'bg-[#6366F1] text-white shadow-lg shadow-indigo-500/20' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-zinc-400 bg-[#1A2035] px-3 py-1.5 rounded-lg border border-[#1F2A40] cursor-pointer hover:border-[#6366F1] transition-all">
          <span className="text-xs font-bold text-white">{selectedAsset}</span>
          <ChevronDown size={14} />
        </div>
        <div className="text-right">
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Total Value</p>
          <p className="text-white font-bold text-xl">$12,840.25</p>
        </div>
      </div>

      <div className="flex-1 min-h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MOCK_DATA[timeframe]}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1F2A40" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#4B5563', fontSize: 10 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              formatter={(val) => [`$${val.toLocaleString()}`, 'Portfolio Value']}
              labelStyle={{ color: '#9CA3AF', fontSize: 12 }}
              contentStyle={{ background: '#1A2035', border: '1px solid #1F2A40', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: '#F9FAFB' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#6366F1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default AssetsPerformanceChart
