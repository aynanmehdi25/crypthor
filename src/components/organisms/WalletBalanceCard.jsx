import React, { useState, useRef, useEffect } from 'react'
import { ArrowUp, ArrowDown, ChevronDown, X, CreditCard, Building2, Wallet, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'react-hot-toast'

const MOCK_WALLETS = [
  { 
    id: 'main', 
    name: 'Main Wallet', 
    balance: 18540.25, 
    bestToken: 'Ethereum', 
    profit: '+$2,784.87', 
    growing: '+14.63%' 
  },
  { 
    id: 'savings', 
    name: 'Savings Wallet', 
    balance: 7320.80, 
    bestToken: 'Bitcoin', 
    profit: '+$1,203.40', 
    growing: '+8.21%' 
  },
  { 
    id: 'trading', 
    name: 'Trading Wallet', 
    balance: 3210.45, 
    bestToken: 'Solana', 
    profit: '+$540.10', 
    growing: '+5.44%' 
  }
]

const Modal = ({ isOpen, onClose, title, children }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-[420px] bg-[#111827] border border-[#1F2A40] rounded-[16px] p-8 shadow-2xl"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
          {children}
        </motion.div>
      </div>
    )}
  </AnimatePresence>
)

const WalletBalanceCard = () => {
  const [selectedWallet, setSelectedWallet] = useState(MOCK_WALLETS[0])
  const [isWalletDropdownOpen, setIsWalletDropdownOpen] = useState(false)
  const [isTopUpOpen, setIsTopUpOpen] = useState(false)
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false)
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('card')
  const [error, setError] = useState(false)
  const dropdownRef = useRef(null)

  // Count-up animation logic
  const [displayValue, setDisplayValue] = useState(0)
  const targetValue = 18540.25

  useEffect(() => {
    const duration = 1500
    const steps = 60
    const increment = targetValue / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= targetValue) {
        setDisplayValue(targetValue)
        clearInterval(timer)
      } else {
        setDisplayValue(current)
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsWalletDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleTopUp = () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError(true)
      return
    }
    toast.success(`✓ $${parseFloat(amount).toLocaleString()} added to ${selectedWallet.name}`)
    setIsTopUpOpen(false)
    setAmount('')
    setError(false)
  }

  const handleWithdraw = () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError(true)
      return
    }
    toast.error(`⏳ Withdrawal of $${parseFloat(amount).toLocaleString()} initiated.`, {
      icon: '⏳',
      style: { background: '#1A2035', color: '#EAB308', border: '1px solid #EAB30833' }
    })
    setIsWithdrawOpen(false)
    setAmount('')
    setError(false)
  }

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-8 h-full shadow-xl flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <span className="text-zinc-500 text-sm font-bold uppercase tracking-wider">{selectedWallet.name}</span>
        
        {/* Wallet Switcher Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsWalletDropdownOpen(!isWalletDropdownOpen)}
            className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md transition-all ${
              isWalletDropdownOpen ? 'bg-[#6366F1] text-white' : 'bg-[#1F2A40]/50 text-zinc-400 hover:text-white'
            }`}
          >
            {selectedWallet.name.split(' ')[0]} <ChevronDown size={14} className={`transition-transform ${isWalletDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isWalletDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-[220px] bg-[#1A2035] border border-[#1F2A40] rounded-[10px] p-2 shadow-2xl z-[110]"
              >
                {MOCK_WALLETS.map((wallet) => (
                  <button
                    key={wallet.id}
                    onClick={() => {
                      setSelectedWallet(wallet)
                      setIsWalletDropdownOpen(false)
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                      selectedWallet.id === wallet.id ? 'bg-[#111827]' : 'hover:bg-[#111827]'
                    }`}
                  >
                    <div className="flex flex-col items-start">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{wallet.name}</span>
                        <span className="text-[10px] text-zinc-500 font-mono">${wallet.balance.toLocaleString()}</span>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-medium">Best: {wallet.bestToken}</span>
                    </div>
                    {selectedWallet.id === wallet.id && <Check size={14} className="text-[#6366F1]" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <motion.div 
        key={selectedWallet.id}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col gap-1 mb-8"
      >
        <h2 className="text-4xl font-bold text-white font-mono tracking-tight">
          ${displayValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '4px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '999px', padding: '3px 10px',
          fontSize: '12px', color: '#10B981', marginTop: '6px',
          alignSelf: 'flex-start'
        }}>
          <span className="arrow-bounce">↑</span>
          <span>+2.4% today</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4">
          <span className="text-[11px] text-zinc-500 font-medium">Best Token: <span className="text-white font-bold">{selectedWallet.bestToken}</span></span>
          <span className="text-[11px] text-[#10B981] font-bold">Total Profit: {selectedWallet.profit}</span>
          <span className="text-[11px] text-[#10B981] font-bold">Avg Growing: {selectedWallet.growing}</span>
        </div>
      </motion.div>

      <div className="flex gap-4">
        <button 
          onClick={() => setIsTopUpOpen(true)}
          className="flex-1 bg-[#6366F1] hover:bg-[#4F46E5] text-white flex items-center justify-center gap-2 py-3 rounded-[10px] font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
        >
          <ArrowUp size={18} /> Top Up
        </button>
        <button 
          onClick={() => setIsWithdrawOpen(true)}
          className="flex-1 bg-transparent border border-[#1F2A40] text-white hover:bg-white/5 flex items-center justify-center gap-2 py-3 rounded-[10px] font-bold transition-all active:scale-95"
        >
          <ArrowDown size={18} /> Withdraw
        </button>
      </div>

      {/* Top Up Modal */}
      <Modal isOpen={isTopUpOpen} onClose={() => setIsTopUpOpen(false)} title="Top Up Wallet">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Amount (USD)</label>
            <input 
              type="number" 
              placeholder="$0.00"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setError(false); }}
              className={`w-full bg-[#1A2035] border rounded-[8px] py-4 px-6 text-2xl font-bold text-white outline-none transition-all ${
                error ? 'border-red-500 focus:border-red-500' : 'border-[#1F2A40] focus:border-[#6366F1]'
              }`}
            />
            {error && <p className="text-red-500 text-[10px] mt-1 font-bold">Please enter a valid amount</p>}
            <div className="flex gap-2 mt-3">
              {['100', '500', '1000', '5000'].map(val => (
                <button 
                  key={val} 
                  onClick={() => { setAmount(val); setError(false); }}
                  className={`flex-1 py-2 rounded-lg border text-xs font-bold transition-all ${
                    amount === val ? 'bg-[#6366F1]/10 border-[#6366F1] text-white' : 'bg-[#1A2035] border-[#1F2A40] text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  ${parseInt(val).toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'card', icon: CreditCard, label: 'Card' },
                { id: 'bank', icon: Building2, label: 'Bank' },
                { id: 'crypto', icon: Wallet, label: 'Crypto' }
              ].map(item => (
                <button 
                  key={item.id}
                  onClick={() => setMethod(item.id)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                    method === item.id ? 'bg-[#6366F1]/10 border-[#6366F1]' : 'bg-[#1A2035] border-[#1F2A40]'
                  }`}
                >
                  <item.icon size={20} className={method === item.id ? 'text-[#6366F1]' : 'text-zinc-500'} />
                  <span className={`text-[10px] font-bold ${method === item.id ? 'text-white' : 'text-zinc-500'}`}>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-zinc-500 font-medium">
            You will receive: <span className="text-white font-bold">${parseFloat(amount || 0).toLocaleString()}</span>
          </p>

          <button 
            onClick={handleTopUp}
            className="w-full h-12 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-[8px] font-bold transition-all"
          >
            Confirm Top Up
          </button>
        </div>
      </Modal>

      {/* Withdraw Modal */}
      <Modal isOpen={isWithdrawOpen} onClose={() => setIsWithdrawOpen(false)} title="Withdraw Funds">
        <div className="space-y-6">
          <p className="text-[11px] text-zinc-500 font-bold uppercase tracking-widest">
            Available Balance: <span className="text-white">${selectedWallet.balance.toLocaleString()}</span>
          </p>
          
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Withdraw Amount (USD)</label>
            <input 
              type="number" 
              placeholder="$0.00"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setError(false); }}
              className={`w-full bg-[#1A2035] border rounded-[8px] py-4 px-6 text-2xl font-bold text-white outline-none transition-all ${
                error ? 'border-red-500 focus:border-red-500' : 'border-[#1F2A40] focus:border-[#6366F1]'
              }`}
            />
            {error && <p className="text-red-500 text-[10px] mt-1 font-bold">Please enter a valid amount</p>}
            <div className="flex gap-2 mt-3">
              {[0.25, 0.5, 0.75, 1].map(pct => (
                <button 
                  key={pct} 
                  onClick={() => { setAmount((selectedWallet.balance * pct).toFixed(2)); setError(false); }}
                  className="flex-1 py-2 rounded-lg bg-[#1A2035] border border-[#1F2A40] text-xs font-bold text-zinc-500 hover:text-zinc-300 transition-all"
                >
                  {pct === 1 ? 'Max' : `${pct * 100}%`}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Withdrawal Method</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'bank', icon: Building2, label: 'Bank Transfer', sub: '2-3 business days' },
                { id: 'crypto', icon: Wallet, label: 'Crypto Wallet', sub: 'Instant' }
              ].map(item => (
                <button 
                  key={item.id}
                  onClick={() => setMethod(item.id)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${
                    method === item.id ? 'bg-white/5 border-[#6366F1]' : 'bg-[#1A2035] border-[#1F2A40]'
                  }`}
                >
                  <item.icon size={20} className={method === item.id ? 'text-[#6366F1]' : 'text-zinc-500'} />
                  <span className={`text-[10px] font-bold ${method === item.id ? 'text-white' : 'text-zinc-500'}`}>{item.label}</span>
                  <span className="text-[8px] text-zinc-500 font-medium uppercase tracking-tighter">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">
              {method === 'bank' ? 'Account Number' : 'Wallet Address'}
            </label>
            <input 
              type="text" 
              placeholder={method === 'bank' ? 'Enter account number' : 'Enter wallet address (0x...)'}
              className="w-full bg-[#1A2035] border border-[#1F2A40] rounded-[8px] py-3 px-4 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-[#6366F1] transition-all"
            />
          </div>

          <p className="text-center text-sm text-zinc-500 font-medium">
            You will receive: <span className="text-white font-bold">${parseFloat(amount || 0).toLocaleString()}</span>
          </p>

          <button 
            onClick={handleWithdraw}
            className="w-full h-12 bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-[8px] font-bold transition-all"
          >
            Confirm Withdrawal
          </button>
        </div>
      </Modal>
    </div>
  )
}

export default WalletBalanceCard
