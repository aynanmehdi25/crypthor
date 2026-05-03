import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown, ArrowUpRight, ArrowDownRight, ArrowUpDown, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePriceStore } from '../../store/usePriceStore'
import PriceTick from '../atoms/PriceTick'
import CoinIcon from '../atoms/CoinIcon'

const TIME_DATA = {
  '1h': [
    { symbol: 'SOL', ch: 0.27, tag: 'Slight recovery' },
    { symbol: 'ETH', ch: 0.12, tag: 'Steady climb' },
    { symbol: 'BTC', ch: 0.09, tag: 'Testing resistance' }
  ],
  '24h': [
    { symbol: 'SOL', ch: 6.45, tag: 'Strong bullish move' },
    { symbol: 'ETH', ch: 3.12, tag: 'Steady upward trend' },
    { symbol: 'BTC', ch: -1.84, tag: 'Slight dip today' }
  ],
  '7d': [
    { symbol: 'SOL', ch: 12.47, tag: 'Weekly breakout' },
    { symbol: 'ETH', ch: 6.25, tag: 'Consistent growth' },
    { symbol: 'BTC', ch: 3.82, tag: 'Recovering strongly' }
  ],
  '30d': [
    { symbol: 'SOL', ch: 28.30, tag: 'Monthly top gainer' },
    { symbol: 'ETH', ch: 18.90, tag: 'Strong month' },
    { symbol: 'BTC', ch: 9.40, tag: 'Steady monthly rise' }
  ]
}

const TIME_OPTIONS = [
  { label: '1h', desc: 'Last 1 hour' },
  { label: '24h', desc: 'Last 24 hours' },
  { label: '7d', desc: 'Last 7 days' },
  { label: '30d', desc: 'Last 30 days' }
]

const TopMoversStrip = () => {
  const coins = usePriceStore(state => state.coins)
  const [activeTime, setActiveTime] = useState('24h')
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false)
  const [sortOrder, setSortOrder] = useState('desc') // 'desc' or 'asc'
  const dropdownRef = useRef(null)

  // Flash Animation Logic
  const [flashClasses, setFlashClasses] = useState({})
  const prevPricesRef = useRef({})

  useEffect(() => {
    const newFlashClasses = { ...flashClasses }
    let changed = false

    // Only track the top 3 movers symbols to avoid unnecessary processing
    const topSymbols = ['SOL', 'ETH', 'BTC']
    
    topSymbols.forEach(symbol => {
      const liveCoin = coins.find(c => c.symbol === symbol)
      if (!liveCoin) return

      const prevPrice = prevPricesRef.current[symbol]
      const currentPrice = liveCoin.price

      if (prevPrice !== undefined && prevPrice !== currentPrice) {
        const flashClass = currentPrice > prevPrice ? 'flash-green' : 'flash-red'
        newFlashClasses[symbol] = flashClass
        changed = true

        // Remove class after 600ms
        setTimeout(() => {
          setFlashClasses(prev => {
            const updated = { ...prev }
            delete updated[symbol]
            return updated
          })
        }, 600)
      }
      
      prevPricesRef.current[symbol] = currentPrice
    })

    if (changed) {
      setFlashClasses(newFlashClasses)
    }
  }, [coins])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsTimeDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Process data with time-specific mock values and current prices from store
  const getTopMovers = () => {
    const timeFrameData = TIME_DATA[activeTime]
    const baseMovers = timeFrameData.map(mock => {
      const liveCoin = coins.find(c => c.symbol === mock.symbol)
      return {
        ...liveCoin,
        ch24h: mock.ch,
        tag: mock.tag
      }
    })

    return baseMovers.sort((a, b) => 
      sortOrder === 'desc' ? b.ch24h - a.ch24h : a.ch24h - b.ch24h
    )
  }

  const topMovers = getTopMovers()

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-6 h-full shadow-xl">
      <style>{`
        @keyframes flashGreen {
          0% { background: transparent; }
          30% { background: rgba(16, 185, 129, 0.15); }
          100% { background: transparent; }
        }
        @keyframes flashRed {
          0% { background: transparent; }
          30% { background: rgba(239, 68, 68, 0.15); }
          100% { background: transparent; }
        }
        .flash-green { animation: flashGreen 0.6s ease-out; }
        .flash-red { animation: flashRed 0.6s ease-out; }
      `}</style>

      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <span className="bg-[#6366F1]/20 text-[#6366F1] text-[10px] font-bold px-2 py-1 rounded tracking-wide">TOP 3</span>
          <span className="text-zinc-500 text-xs">Suggested by 24h market performance</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Time Filter Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsTimeDropdownOpen(!isTimeDropdownOpen)}
              className={`flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-md transition-all ${
                isTimeDropdownOpen ? 'bg-[#6366F1] text-white' : 'bg-[#1F2A40]/50 text-zinc-400 hover:text-white'
              }`}
            >
              {activeTime} <ChevronDown size={14} className={isTimeDropdownOpen ? 'rotate-180 transition-transform' : ''} />
            </button>

            <AnimatePresence>
              {isTimeDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-[160px] bg-[#1A2035] border border-[#1F2A40] rounded-[10px] p-2 shadow-2xl z-[110]"
                >
                  {TIME_OPTIONS.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => {
                        setActiveTime(opt.label)
                        setIsTimeDropdownOpen(false)
                      }}
                      className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[#111827] transition-all group"
                    >
                      <div className="flex flex-col items-start">
                        <span className="text-xs font-bold text-white group-hover:text-[#6366F1]">{opt.label}</span>
                        <span className="text-[10px] text-zinc-500">{opt.desc}</span>
                      </div>
                      {activeTime === opt.label && <Check size={14} className="text-[#6366F1]" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sort Button */}
          <button 
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            className={`p-1.5 rounded-md transition-all ${
              sortOrder === 'asc' ? 'bg-[#6366F1]/20 text-[#6366F1]' : 'text-zinc-500 hover:text-white'
            }`}
          >
            <ArrowUpDown size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {topMovers.map((coin, i) => (
          <motion.div 
            key={coin.symbol} 
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-2">
              <CoinIcon symbol={coin.symbol} className="w-10 h-10" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">{coin.name}</span>
                <span className="text-[10px] text-zinc-500 font-medium tracking-wider">{coin.symbol}</span>
              </div>
            </div>
            
            <div className="flex items-end gap-2 mt-2">
              <div className={`px-2 py-0.5 rounded-md transition-colors ${flashClasses[coin.symbol] || ''}`}>
                <PriceTick value={coin.price} className="text-2xl font-bold text-white" />
              </div>
              <div className={`flex items-center gap-0.5 text-[11px] font-bold px-1.5 py-0.5 rounded ${
                coin.ch24h >= 0 ? 'text-[#10B981] bg-[#10B981]/10' : 'text-[#EF4444] bg-[#EF4444]/10'
              }`}>
                {coin.ch24h >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {Math.abs(coin.ch24h)}%
              </div>
            </div>
            
            <span className="text-[11px] text-zinc-500 font-medium h-4">{coin.tag}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default TopMoversStrip
