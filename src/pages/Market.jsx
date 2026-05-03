import React, { useState, useRef, useEffect } from 'react'
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import MarketStatsBar from '../components/organisms/MarketStatsBar'
import MarketCapChart from '../components/organisms/MarketCapChart'
import CoinTable from '../components/organisms/CoinTable'

const categories = ["All", "DeFi", "Layer 1", "Layer 2", "NFT", "Metaverse", "Stablecoins"]
const performanceOptions = ["Gainers", "Losers"]

const Market = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [showFilters, setShowFilters] = useState(false)
  const filterRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilters(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleFilterSelect = (cat) => {
    setActiveCategory(cat)
  }

  const isFilterActive = activeCategory !== 'All'

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <style>{`
        .market-stat-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          cursor: pointer;
        }
        .market-stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(99, 102, 241, 0.15);
          border-color: rgba(99, 102, 241, 0.4) !important;
        }
        .market-stat-card:hover .market-stat-value {
          color: #6366F1 !important;
          transition: color 0.2s ease;
        }
      `}</style>
      {/* ROW 1: Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Market</h2>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input 
              type="text" 
              placeholder="Search coins..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111827] border border-[#1F2A40] rounded-[8px] py-2 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-[#6366F1] transition-all"
            />
          </div>
          
          <div className="relative" ref={filterRef}>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`relative flex items-center gap-2 px-4 py-2 border rounded-[8px] transition-all text-sm font-medium ${
                showFilters ? 'bg-[#1A2035] border-[#6366F1] text-white' : 'bg-[#111827] border-[#1F2A40] text-zinc-400 hover:text-white'
              }`}
            >
              <SlidersHorizontal size={18} />
              <span className="hidden sm:inline">Filters</span>
              {isFilterActive && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#6366F1] rounded-full border-2 border-[#09090b]" />
              )}
            </button>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-[300px] bg-[#1A2035] border border-[#1F2A40] rounded-[12px] p-5 shadow-2xl z-[100]"
                >
                  <div className="mb-6">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-3">Categories</p>
                    <div className="flex flex-wrap gap-2">
                      {categories.map(cat => (
                        <button
                          key={cat}
                          onClick={() => handleFilterSelect(cat)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                            activeCategory === cat ? 'bg-[#6366F1] text-white' : 'bg-[#111827] text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-3">Performance</p>
                    <div className="flex flex-wrap gap-2">
                      {performanceOptions.map(opt => (
                        <button
                          key={opt}
                          onClick={() => handleFilterSelect(opt)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                            activeCategory === opt ? 'bg-[#6366F1] text-white' : 'bg-[#111827] text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-[#1F2A40] mb-4" />
                  
                  <button 
                    onClick={() => { setActiveCategory('All'); setShowFilters(false); }}
                    className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 text-xs font-bold transition-all"
                  >
                    <RotateCcw size={14} />
                    Reset Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ROW 2: Stats Bar */}
      <MarketStatsBar />

      {/* ROW 3: Market Cap Chart */}
      <MarketCapChart />

      {/* ROW 4: Category Tabs - SYNCED */}
      <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 -mx-2 px-2">
        {[...categories, ...performanceOptions].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
              activeCategory === cat 
                ? 'bg-[#6366F1] text-white shadow-lg shadow-indigo-500/20' 
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-[#6366F1]/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ROW 5: Full Table */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <h3 className="text-xl font-bold text-white">Cryptocurrency Prices</h3>
          <span className="text-zinc-500 text-xs font-medium">Updated 3s ago</span>
        </div>
        <CoinTable searchQuery={searchQuery} activeCategory={activeCategory} />
      </div>
    </div>
  )
}

export default Market
