import React from 'react'
import CandlestickChart from '../components/organisms/CandlestickChart'
import SwapPanel from '../components/organisms/SwapPanel'
import RecentTradesTable from '../components/organisms/RecentTradesTable'
import OrderBook from '../components/organisms/OrderBook'

const Exchange = () => {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10 max-w-full">
      {/* ROW 1: Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Exchange</h2>
          <p className="text-zinc-500 text-sm mt-1">Swap tokens instantly at the best rates</p>
        </div>
        <div className="bg-[#111827] border border-[#1F2A40] rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
          <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">24h Volume:</span>
          <span className="text-xs text-white font-bold">$89.4B</span>
        </div>
      </div>

      {/* ROW 2: Chart & Swap - Enforced 60/40 Split */}
      <div className="flex flex-col lg:flex-row gap-6 w-full items-start">
        <div className="w-full lg:flex-[0_0_60%] lg:max-width-[60%] h-[640px]">
          <CandlestickChart />
        </div>
        <div className="w-full lg:flex-[0_0_calc(40%-24px)] lg:max-width-[calc(40%-24px)] h-[640px]">
          <SwapPanel />
        </div>
      </div>

      {/* ROW 3: Recent Trades */}
      <div className="w-full overflow-hidden">
        <RecentTradesTable />
      </div>

      {/* ROW 4: Order Book */}
      <div className="w-full overflow-hidden">
        <OrderBook />
      </div>
    </div>
  )
}

export default Exchange
