import React from 'react'

const CoinIcon = ({ symbol, className = 'w-8 h-8' }) => {
  const colors = {
    BTC: 'bg-orange-500/20 text-orange-500',
    ETH: 'bg-blue-500/20 text-blue-500',
    SOL: 'bg-purple-500/20 text-purple-500',
    ADA: 'bg-blue-600/20 text-blue-600',
    BNB: 'bg-yellow-500/20 text-yellow-500',
    DOT: 'bg-pink-500/20 text-pink-500'
  }

  const colorClass = colors[symbol] || 'bg-zinc-800 text-zinc-400'

  return (
    <div className={`${className} rounded-full flex items-center justify-center font-bold text-[10px] border border-white/5 ${colorClass}`}>
      {symbol.substring(0, 2)}
    </div>
  )
}

export default CoinIcon
