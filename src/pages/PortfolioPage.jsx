import React from 'react'
import { Wallet, TrendingUp, Trophy, Layers } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const allocationData = [
  { name: 'BTC', value: 35, amount: '$6,489.09', color: '#F7931A' },
  { name: 'ETH', value: 25, amount: '$4,635.06', color: '#627EEA' },
  { name: 'SOL', value: 20, amount: '$3,708.05', color: '#9945FF' },
  { name: 'BNB', value: 10, amount: '$1,854.03', color: '#F3BA2F' },
  { name: 'ADA', value: 6,  amount: '$1,112.42', color: '#0033AD' },
  { name: 'Other', value: 4, amount: '$741.61', color: '#6366F1' },
];

const StatCard = ({ icon: Icon, value, label, subLabel, iconColor, bgColor, valueColor = 'text-white' }) => (
  <div className="flex-1 bg-[#111827] border border-[#1F2A40] rounded-[16px] p-6 shadow-xl flex flex-col gap-4 stat-card">
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bgColor} stat-icon`}>
      <Icon size={20} className={iconColor} />
    </div>
    <div className="space-y-1">
      <h4 className={`text-2xl font-bold ${valueColor} tracking-tight stat-value`}>{value}</h4>
      <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">{label}</p>
      <p className={`text-[11px] font-medium ${subLabel.includes('+') ? 'text-[#10B981]' : 'text-zinc-600'}`}>{subLabel}</p>
    </div>
  </div>
)

const PortfolioPage = () => {
  return (
    <div className="flex-1 p-8 pt-24 min-h-screen bg-[#0B0E1A]">
      <style>{`
        @keyframes progressFill {
          from { width: 0%; }
          to { width: var(--target-width); }
        }
        .holding-row {
          transition: background 0.2s ease, padding 0.2s ease, border-radius 0.2s ease, transform 0.2s ease;
          cursor: pointer;
        }
        .holding-row:hover {
          background: rgba(99, 102, 241, 0.08);
          transform: translateX(4px);
        }
        .holding-row:hover .coin-name {
          color: #6366F1 !important;
        }
        .holding-row:hover .progress-fill {
          filter: brightness(1.3);
          box-shadow: 0 0 8px currentColor;
          transition: filter 0.2s ease, box-shadow 0.2s ease;
        }
        .holding-row:hover .coin-pct {
          transform: scale(1.05);
          color: #fff !important;
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .stat-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          cursor: pointer;
        }
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(99, 102, 241, 0.15);
          border-color: rgba(99, 102, 241, 0.4) !important;
        }
        .stat-card:hover .stat-icon {
          transform: scale(1.1);
          transition: transform 0.2s ease;
        }
        .stat-value {
          transition: color 0.2s ease;
        }
        .stat-card:hover .stat-value {
          color: #6366F1 !important;
        }
      `}</style>
      <div className="max-w-6xl mx-auto space-y-6 pb-12">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">Portfolio</h1>
          <p className="text-zinc-500 text-sm font-medium">Track your holdings and performance</p>
        </div>

        {/* Stats Row */}
        <div className="flex flex-col lg:flex-row gap-5">
          <StatCard icon={Wallet} value="$18,540.25" label="Total Portfolio Value" subLabel="+$1,240.50 today" iconColor="text-[#6366F1]" bgColor="bg-[#6366F1]/15" />
          <StatCard icon={TrendingUp} value="+$3,821.40" label="Total P&L" subLabel="+25.9% all time" iconColor="text-[#10B981]" bgColor="bg-[#10B981]/15" valueColor="text-[#10B981]" />
          <StatCard icon={Trophy} value="SOL" label="Best Performer" subLabel="+184.2% all time" iconColor="text-[#F59E0B]" bgColor="bg-[#F59E0B]/15" />
          <StatCard icon={Layers} value="6" label="Total Holdings" subLabel="Across 6 assets" iconColor="text-[#6366F1]" bgColor="bg-[#6366F1]/15" />
        </div>

        {/* Allocation Content */}
        <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
          {/* Donut Chart Card */}
          <div className="w-full lg:w-[40%] bg-[#111827] border border-[#1F2A40] rounded-[16px] p-6 shadow-xl flex flex-col">
            <h3 className="text-[#F9FAFB] text-base font-semibold mb-4 border-l-4 border-[#6366F1] pl-3">Asset Allocation</h3>
            
            <div className="h-[280px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    dataKey="value"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A2035', border: '1px solid #1F2A40', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#F9FAFB' }}
                    formatter={(val, name) => [val + '%', name]}
                  />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest">Total</span>
                <span className="text-white text-xl font-bold">$18,540</span>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              {allocationData.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-[#9CA3AF] text-xs font-medium">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Placeholder for next step */}
          <div style={{
            flex: 1,
            background: '#111827',
            border: '1px solid #1F2A40',
            borderRadius: '12px',
            padding: '24px'
          }}>
            <h3 style={{
              color: '#F9FAFB',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '16px',
              borderLeft: '4px solid #6366F1',
              paddingLeft: '10px'
            }}>
              Holdings Breakdown
            </h3>
            <div className="holding-row" style={{ paddingTop: '12px', paddingLeft: '8px', paddingRight: '8px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F7931A' }} />
                  <span className="coin-name" style={{ color: '#F9FAFB', fontSize: '14px', transition: 'color 0.2s' }}>BTC</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="coin-pct" style={{ color: '#F9FAFB', fontSize: '14px', fontWeight: '600' }}>35%</div>
                  <div style={{ color: '#9CA3AF', fontSize: '12px' }}>$6,489.09</div>
                </div>
              </div>
              <div style={{ background: '#1F2A40', height: '4px', borderRadius: '999px' }}>
                <div className="progress-fill" style={{ background: '#F7931A', width: '35%', height: '4px', borderRadius: '999px', color: '#F7931A' }} />
              </div>
            </div>
            {[
              { name: 'ETH', pct: 25, amount: '$4,635.06', color: '#627EEA' },
              { name: 'SOL', pct: 20, amount: '$3,708.05', color: '#9945FF' },
              { name: 'BNB', pct: 10, amount: '$1,854.03', color: '#F3BA2F' },
              { name: 'ADA', pct: 6,  amount: '$1,112.42', color: '#0033AD' },
              { name: 'Other', pct: 4, amount: '$741.61',  color: '#6366F1' },
            ].map((coin) => (
              <div key={coin.name} className="holding-row" style={{ paddingTop: '12px', borderTop: '1px solid #1F2A40', marginTop: '12px', paddingLeft: '8px', paddingRight: '8px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: coin.color }} />
                    <span className="coin-name" style={{ color: '#F9FAFB', fontSize: '14px', transition: 'color 0.2s' }}>{coin.name}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="coin-pct" style={{ color: '#F9FAFB', fontSize: '14px', fontWeight: '600' }}>{coin.pct}%</div>
                    <div style={{ color: '#9CA3AF', fontSize: '12px' }}>{coin.amount}</div>
                  </div>
                </div>
                <div style={{ background: '#1F2A40', height: '4px', borderRadius: '999px' }}>
                  <div className="progress-fill" style={{ background: coin.color, width: `${coin.pct}%`, height: '4px', borderRadius: '999px', color: coin.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioPage
