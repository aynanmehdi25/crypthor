import React, { useState, useRef, useEffect } from 'react'
import { ArrowDown, ArrowUpDown, ChevronDown, Info, DollarSign, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePriceStore } from '../../store/usePriceStore'
import CoinIcon from '../atoms/CoinIcon'

const AVAILABLE_COINS = [
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'SOL', name: 'Solana' },
  { symbol: 'BNB', name: 'BNB' },
  { symbol: 'ADA', name: 'Cardano' },
  { symbol: 'XRP', name: 'XRP' },
  { symbol: 'DOGE', name: 'Dogecoin' },
  { symbol: 'MATIC', name: 'Polygon' }
]

const TokenSelector = ({ selected, onSelect, exclude, disabled }) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const coins = usePriceStore(state => state.coins)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <div 
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`flex items-center gap-2 bg-[#111827] px-2 py-1 rounded-md border border-[#1F2A40] transition-colors ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-white/5'
        }`}
      >
        <CoinIcon symbol={selected} className="w-5 h-5" />
        <span className="text-xs font-bold text-white">{selected}</span>
        {!disabled && <ChevronDown size={14} className="text-zinc-500" />}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-[240px] bg-[#1A2035] border border-[#1F2A40] rounded-[10px] p-2 shadow-2xl z-[100]"
          >
            {AVAILABLE_COINS.map((coin) => {
              const isSelected = selected === coin.symbol
              const isExcluded = exclude === coin.symbol
              const livePrice = coins.find(c => c.symbol === coin.symbol)?.price || 0

              return (
                <button
                  key={coin.symbol}
                  disabled={isExcluded}
                  onClick={() => {
                    onSelect(coin.symbol)
                    setIsOpen(false)
                  }}
                  className={`w-full flex items-center justify-between p-2 rounded-lg transition-all ${
                    isExcluded ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#111827]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CoinIcon symbol={coin.symbol} className="w-8 h-8" />
                    <div className="flex flex-col items-start">
                      <span className="text-xs font-bold text-white">{coin.symbol}</span>
                      <span className="text-[10px] text-zinc-500 font-medium">{coin.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-400 font-mono">${livePrice.toLocaleString()}</span>
                    {isSelected && <Check size={14} className="text-[#6366F1]" />}
                  </div>
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const ExchangeWidget = () => {
  const [activeTab, setActiveTab] = useState('Swap')
  const [amount, setAmount] = useState('0.15')
  const [fromToken, setFromToken] = useState('ETH')
  const [toToken, setToToken] = useState('BTC')
  
  const coins = usePriceStore(state => state.coins)
  const fromPrice = coins.find(c => c.symbol === (activeTab === 'Buy' ? 'USD' : fromToken))?.price || 2562.14
  const toPrice = coins.find(c => c.symbol === (activeTab === 'Sell' ? 'USD' : toToken))?.price || 70920.35
  
  // Rate logic
  const currentRate = fromPrice / toPrice

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab === 'Sell') { setFromToken('ETH'); setToToken('USD'); setAmount('0.15'); }
    else if (tab === 'Buy') { setFromToken('USD'); setToToken('ETH'); setAmount('500'); }
    else { setFromToken('ETH'); setToToken('BTC'); setAmount('0.15'); }
  }

  const renderInputSection = () => {
    const isUSD = activeTab === 'Buy'
    const balance = isUSD ? '$5,240.00' : `1.94 ${fromToken}`
    
    return (
      <>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{activeTab === 'Sell' ? 'You Sell' : 'You Pay'}</span>
          <span className="text-[10px] text-zinc-400 font-medium">Balance: {balance}</span>
        </div>
        <div className="bg-[#1A2035] border border-[#1F2A40] rounded-[10px] p-4 flex justify-between items-center group focus-within:border-[#6366F1] transition-all">
          <input 
            type="text" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-transparent text-xl font-bold text-white outline-none w-1/2"
          />
          <TokenSelector 
            selected={fromToken} 
            onSelect={setFromToken} 
            exclude={toToken}
            disabled={activeTab === 'Buy'} // USD is fixed in Buy
          />
        </div>
        <p className="text-[10px] text-zinc-500 mt-2 font-medium italic">
          ≈ {isUSD ? `${(parseFloat(amount || 0) / fromPrice).toFixed(6)} ETH` : `$${(parseFloat(amount || 0) * fromPrice).toLocaleString()}`}
        </p>
      </>
    )
  }

  const renderOutputSection = () => {
    const isUSD = activeTab === 'Sell'
    const receiveAmount = activeTab === 'Swap' 
      ? (parseFloat(amount || 0) * (fromPrice / toPrice)).toFixed(4)
      : isUSD 
        ? (parseFloat(amount || 0) * fromPrice).toLocaleString()
        : (parseFloat(amount || 0) / fromPrice).toFixed(4)

    return (
      <div className="bg-[#1A2035] border border-[#1F2A40] rounded-[10px] p-4 flex justify-between items-center">
        <span className="text-xl font-bold text-white">
          {isUSD ? `$${receiveAmount}` : receiveAmount}
        </span>
        <TokenSelector 
          selected={toToken} 
          onSelect={setToToken} 
          exclude={fromToken}
          disabled={activeTab === 'Sell'} // USD is fixed in Sell
        />
      </div>
    )
  }

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-6 shadow-xl h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-6">Exchange</h3>
      
      <div className="flex bg-[#1A2035] p-1 rounded-lg mb-6">
        {['Sell', 'Buy', 'Swap'].map((tab) => (
          <button 
            key={tab} 
            onClick={() => handleTabChange(tab)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${
              activeTab === tab ? 'bg-[#6366F1] text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        {renderInputSection()}

        <div className="flex justify-center -my-3 relative z-10">
          <button className="bg-[#1A2035] text-[#6366F1] p-1.5 rounded-full border-4 border-[#111827] shadow-lg">
            {activeTab === 'Swap' ? <ArrowUpDown size={16} /> : <ArrowDown size={16} />}
          </button>
        </div>

        <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">You Receive</div>
        {renderOutputSection()}
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex justify-between text-[11px]">
          <span className="text-zinc-500 flex items-center gap-1">Rate <Info size={10} /></span>
          <span className="text-zinc-300 font-medium">
            1 {fromToken} = {currentRate.toFixed(6)} {toToken}
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-zinc-500">Fee</span>
          <span className="text-[#10B981] font-bold">Free</span>
        </div>
      </div>

      <button className={`w-full mt-6 py-3 rounded-[10px] text-white font-bold text-sm shadow-lg transition-all active:scale-95 ${
        activeTab === 'Sell' ? 'bg-[#EF4444]' : activeTab === 'Buy' ? 'bg-[#10B981]' : 'bg-[#6366F1]'
      }`}>
        {activeTab === 'Sell' ? 'Sell Now' : activeTab === 'Buy' ? 'Buy Now' : 'Swap Now'}
      </button>
    </div>
  )
}

export default ExchangeWidget
