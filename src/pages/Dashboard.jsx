import React from 'react'
import { Bell } from 'lucide-react'
import WalletBalanceCard from '../components/organisms/WalletBalanceCard'
import TopMoversStrip from '../components/organisms/TopMoversStrip'
import AssetsPerformanceChart from '../components/organisms/AssetsPerformanceChart'
import ExchangeWidget from '../components/organisms/ExchangeWidget'
import MarketPreviewTable from '../components/organisms/MarketPreviewTable'

const Dashboard = () => {
  const [time, setTime] = React.useState(new Date());
  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const formatted = time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'short', day: '2-digit', month: 'short' });

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <style>{`
        @keyframes borderGlow {
          0% { box-shadow: 0 0 8px rgba(99, 102, 241, 0.2), 0 0 16px rgba(99, 102, 241, 0.1); }
          50% { box-shadow: 0 0 16px rgba(99, 102, 241, 0.4), 0 0 32px rgba(99, 102, 241, 0.2); }
          100% { box-shadow: 0 0 8px rgba(99, 102, 241, 0.2), 0 0 16px rgba(99, 102, 241, 0.1); }
        }
        .wallet-glow {
          animation: borderGlow 3s ease-in-out infinite;
          border: 1px solid rgba(99, 102, 241, 0.4) !important;
          border-radius: 12px;
        }
        @keyframes drawLine {
          from {
            stroke-dashoffset: 200;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        .sparkline-draw path {
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: drawLine 1.2s ease-out forwards;
        }
        @keyframes arrowBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .arrow-bounce {
          animation: arrowBounce 1.5s ease-in-out infinite;
          display: inline-block;
        }
      `}</style>

      {/* Header Info */}
      <div className="mb-2 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Dashboard Overview</h2>
          <p className="text-zinc-500 text-sm mt-1">Welcome back, Violeta. Your portfolio is up <span className="text-[#10B981] font-bold">+14.6%</span> today.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div style={{ background: '#1A2035', border: '1px solid #1F2A40', borderRadius: '8px', padding: '6px 12px', fontSize: '13px', color: '#F9FAFB' }} className="flex items-center">
            <span style={{ color: '#9CA3AF', marginRight: '6px' }}>{dateStr}</span>{formatted}
          </div>
          <button className="w-10 h-10 flex items-center justify-center bg-[#1A2035] border border-[#1F2A40] rounded-lg text-zinc-400 hover:text-white transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#1A2035]" />
          </button>
        </div>
      </div>

      {/* ROW 1: Wallet & Movers */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        <div className="lg:col-span-4 wallet-glow">
          <WalletBalanceCard />
        </div>
        <div className="lg:col-span-6">
          <TopMoversStrip />
        </div>
      </div>

      {/* ROW 2: Performance & Exchange */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        <div className="lg:col-span-7">
          <AssetsPerformanceChart />
        </div>
        <div className="lg:col-span-3">
          <ExchangeWidget />
        </div>
      </div>

      {/* ROW 3: Market Preview */}
      <div className="w-full">
        <MarketPreviewTable />
      </div>
    </div>
  )
}

export default Dashboard
