import React, { useState, useRef, useEffect } from 'react'
import { ArrowDown, ArrowUpDown, ChevronDown, Info, DollarSign, Check, Settings, RotateCw } from 'lucide-react'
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
        className={`flex items-center gap-2 bg-[#111827] px-3 py-1.5 rounded-lg border border-[#1F2A40] transition-all ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-[#6366F1] hover:bg-white/5'
        }`}
      >
        <CoinIcon symbol={selected} className="w-5 h-5" />
        <span className="text-sm font-bold text-white">{selected}</span>
        {!disabled && <ChevronDown size={14} className="text-zinc-500" />}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-[240px] bg-[#1A2035] border border-[#1F2A40] rounded-[12px] p-2 shadow-2xl z-[100]"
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
                  className={`w-full flex items-center justify-between p-2.5 rounded-lg transition-all ${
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

const SwapPanel = () => {
  const [activeTab, setActiveTab] = useState('Swap')
  const [amount, setAmount] = useState('0.15')
  const [fromToken, setFromToken] = useState('ETH')
  const [toToken, setToToken] = useState('BTC')

  const coins = usePriceStore(state => state.coins)
  const fromPrice = coins.find(c => c.symbol === (activeTab === 'Buy' ? 'USD' : fromToken))?.price || 2562.14
  const toPrice = coins.find(c => c.symbol === (activeTab === 'Sell' ? 'USD' : toToken))?.price || 70920.35
  const currentRate = fromPrice / toPrice

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab === 'Sell') { setFromToken('ETH'); setToToken('USD'); setAmount('0.15'); }
    else if (tab === 'Buy') { setFromToken('USD'); setToToken('ETH'); setAmount('500'); }
    else { setFromToken('ETH'); setToToken('BTC'); setAmount('0.15'); }
  }

  const renderInputBlock = () => {
    const isUSD = activeTab === 'Buy'
    const balance = isUSD ? '$5,240.00' : `1.94 ${fromToken}`
    
    return (
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{activeTab === 'Sell' ? 'You Sell' : 'You Pay'}</span>
          <span className="text-xs text-zinc-500 font-medium">Balance: {balance}</span>
        </div>
        <div className="bg-[#1A2035] border border-[#1F2A40] rounded-[16px] p-5 flex justify-between items-center group focus-within:border-[#6366F1] transition-all">
          <div className="flex flex-col gap-1 w-full">
            <input 
              type="text" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent text-2xl font-bold text-white outline-none w-full"
            />
            <p className="text-xs text-zinc-500 font-medium italic">
              ≈ {isUSD ? `${(parseFloat(amount || 0) / fromPrice).toFixed(6)} ETH` : `$${(parseFloat(amount || 0) * fromPrice).toLocaleString()}`}
            </p>
          </div>
          {isUSD ? (
            <div className="flex items-center gap-2 bg-[#111827] px-3 py-1.5 rounded-lg border border-[#1F2A40]">
              <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <DollarSign size={14} className="text-emerald-500" />
              </div>
              <span className="text-sm font-bold text-white">USD</span>
            </div>
          ) : (
            <TokenSelector 
              selected={fromToken} 
              onSelect={setFromToken} 
              exclude={toToken}
              disabled={activeTab === 'Buy'}
            />
          )}
        </div>
      </div>
    )
  }

  const renderOutputBlock = () => {
    const isUSD = activeTab === 'Sell'
    const receiveAmount = activeTab === 'Swap' 
      ? (parseFloat(amount || 0) * (fromPrice / toPrice)).toFixed(4)
      : isUSD 
        ? (parseFloat(amount || 0) * fromPrice).toLocaleString()
        : (parseFloat(amount || 0) / fromPrice).toFixed(4)

    return (
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">You Receive</span>
        </div>
        <div className="bg-[#1A2035] border border-[#1F2A40] rounded-[16px] p-5 flex justify-between items-center">
          <span className="text-2xl font-bold text-white">
            {isUSD ? `$${receiveAmount}` : receiveAmount}
          </span>
          {isUSD ? (
            <div className="flex items-center gap-2 bg-[#111827] px-3 py-1.5 rounded-lg border border-[#1F2A40]">
              <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <DollarSign size={14} className="text-emerald-500" />
              </div>
              <span className="text-sm font-bold text-white">USD</span>
            </div>
          ) : (
            <TokenSelector 
              selected={toToken} 
              onSelect={setToToken} 
              exclude={fromToken}
              disabled={activeTab === 'Sell'}
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-8 shadow-xl h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-bold text-white tracking-tight">Swap Terminal</h3>
        <div className="flex gap-4">
          <button className="text-zinc-500 hover:text-white transition-colors"><RotateCw size={18} /></button>
          <button className="text-zinc-500 hover:text-white transition-colors"><Settings size={18} /></button>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex bg-[#1A2035] p-1 rounded-[12px] mb-8">
        {['Sell', 'Buy', 'Swap'].map((tab) => (
          <button 
            key={tab} 
            onClick={() => handleTabChange(tab)}
            className={`flex-1 py-2 text-sm font-bold rounded-[10px] transition-all ${
              activeTab === tab ? 'bg-[#6366F1] text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {renderInputBlock()}

        <div className="flex justify-center -my-6 relative z-10">
          <button className="bg-[#1A2035] text-[#6366F1] p-2 rounded-full border-4 border-[#111827] shadow-xl hover:scale-110 transition-transform active:scale-95">
            {activeTab === 'Swap' ? <ArrowUpDown size={20} /> : <ArrowDown size={20} />}
          </button>
        </div>

        {renderOutputBlock()}
      </div>

      {/* Transaction Details */}
      <div className="mt-8 space-y-3 bg-[#1A2035]/30 p-4 rounded-xl border border-[#1F2A40]/50">
        <div className="flex justify-between text-xs">
          <span className="text-zinc-500 flex items-center gap-1">Rate <Info size={12} /></span>
          <span className="text-zinc-300 font-bold">1 {fromToken} = {currentRate.toFixed(6)} {toToken}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-zinc-500">Price Impact</span>
          <span className="text-[#10B981] font-bold">&lt; 0.01%</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-zinc-500">Fee</span>
          <span className="text-[#10B981] font-bold">Free</span>
        </div>
        <div className="flex justify-between text-xs pt-1 border-t border-[#1F2A40]/50">
          <span className="text-zinc-500">Total Cost</span>
          <span className="text-white font-bold">{amount} {fromToken}</span>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <button className={`w-full h-[52px] rounded-[10px] text-white font-bold text-sm shadow-xl transition-all active:scale-95 ${
          activeTab === 'Sell' ? 'bg-[#EF4444]' : activeTab === 'Buy' ? 'bg-[#10B981]' : 'bg-[#6366F1]'
        }`}>
          {activeTab === 'Sell' ? 'Sell Now' : activeTab === 'Buy' ? 'Buy Now' : 'Swap Now'}
        </button>
        <span className="text-[11px] text-zinc-500 font-medium">Powered by Crypthor Protocol</span>
      </div>
    </div>
  )
}

export default SwapPanel
