import React, { useState, useRef, useEffect, useMemo } from 'react'
import { ComposedChart, Bar, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, TrendingDown, ChevronDown, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const PAIRS_DATA = {
  "ETH/BTC": { price: 2582.14, change: 2.97, o: 2590, h: 2605, l: 2575, c: 2582, range: [2520, 2610] },
  "ETH/USD": { price: 2562.14, change: 1.84, o: 2540, h: 2598, l: 2530, c: 2562, range: [2530, 2600] },
  "BTC/USD": { price: 70920.35, change: 1.45, o: 70100, h: 71200, l: 69800, c: 70920, range: [69800, 71200] },
  "SOL/USD": { price: 156.48, change: 5.21, o: 149, h: 158, l: 147, c: 156, range: [147, 158] },
  "BNB/USD": { price: 412.30, change: 0.89, o: 408, h: 415, l: 406, c: 412, range: [406, 415] },
  "SOL/BTC": { price: 0.00221, change: 4.10, o: 0.00210, h: 0.00225, l: 0.00208, c: 0.00221, range: [0.00208, 0.00225] }
}

const generateMockOHLC = (count, format, volatility, basePrice, pairRange) => {
  const [min, max] = pairRange
  return Array.from({ length: count }).map((_, i) => {
    const o = min + Math.random() * (max - min)
    const c = min + Math.random() * (max - min)
    const h = Math.min(max, Math.max(o, c) + (Math.random() * (max - min) * 0.1))
    const l = Math.max(min, Math.min(o, c) - (Math.random() * (max - min) * 0.1))
    return { label: format(i), open: o, high: h, low: l, close: c, volume: Math.floor(Math.random() * 1000 + 500) }
  })
}

const CustomSVGChart = ({ data, width = "100%", height = 280, liveCandle, onHover }) => {
  const svgRef = useRef(null)
  const [dims, setDims] = useState({ width: 600, height })
  const [hoverIdx, setHoverIdx] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (svgRef.current) setDims({ width: svgRef.current.clientWidth, height })
    const handleResize = () => { if (svgRef.current) setDims({ width: svgRef.current.clientWidth, height }) }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [height])

  const padding = { top: 10, right: 10, bottom: 30, left: 60 }
  const chartWidth = dims.width - padding.left - padding.right
  const chartHeight = dims.height - padding.top - padding.bottom

  const allCandles = [...data, liveCandle]
  const allValues = allCandles.flatMap(d => [d.high, d.low])
  const minVal = Math.min(...allValues) * 0.999
  const maxVal = Math.max(...allValues) * 1.001

  const totalCandles = allCandles.length
  // Candle Slot logic: Slot = chartWidth / totalCandles
  // Width = Slot * 0.7
  const slotWidth = chartWidth / totalCandles
  const candleWidth = slotWidth * 0.7
  
  const xScale = (i) => i * slotWidth + (slotWidth / 2)
  const yScale = (v) => chartHeight - ((v - minVal) / (maxVal - minVal)) * chartHeight

  const yTickValues = Array.from({ length: 5 }, (_, i) => minVal + (i / 4) * (maxVal - minVal))
  const formatPrice = (v) => v < 1 ? `$${v.toFixed(5)}` : `$${Math.round(v).toLocaleString()}`

  const handleMouseMove = (e) => {
    if (!svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - padding.left
    if (x < 0 || x > chartWidth) { setHoverIdx(null); onHover(null); return; }
    const idx = Math.floor(x / slotWidth)
    const clampedIdx = Math.max(0, Math.min(idx, totalCandles - 1))
    setHoverIdx(clampedIdx)
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    onHover(allCandles[clampedIdx])
  }

  const handleMouseLeave = () => { setHoverIdx(null); onHover(null); }

  return (
    <div className="relative w-full" style={{ height: dims.height }}>
      <svg 
        ref={svgRef} 
        width={width} 
        height={dims.height} 
        style={{ overflow: 'visible', cursor: 'crosshair' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        <g transform={`translate(${padding.left}, ${padding.top})`}>
          {yTickValues.map((v, i) => (
            <g key={i}>
              <line x1={0} y1={yScale(v)} x2={chartWidth} y2={yScale(v)} stroke="#1F2A40" strokeWidth={1} strokeDasharray="4 4" />
              <text x={-8} y={yScale(v)} textAnchor="end" dominantBaseline="middle" fill="#4B5563" fontSize={10}>{formatPrice(v)}</text>
            </g>
          ))}

          {hoverIdx !== null && (
            <line x1={xScale(hoverIdx)} y1={0} x2={xScale(hoverIdx)} y2={chartHeight} stroke="#6366F1" strokeWidth={1} strokeOpacity={0.5} />
          )}

          {allCandles.map((d, i) => {
            const isHovered = hoverIdx === i
            const bullish = d.close >= d.open
            const color = bullish ? '#10B981' : '#EF4444'
            const bodyTop = yScale(Math.max(d.open, d.close))
            const bodyBottom = yScale(Math.min(d.open, d.close))
            const x = xScale(i)

            return (
              <g key={i}>
                {/* Centered Wick 1.5px */}
                <line x1={x} y1={yScale(d.high)} x2={x} y2={yScale(d.low)} stroke={color} strokeWidth={1.5} />
                <rect 
                  x={x - candleWidth / 2} 
                  y={bodyTop} 
                  width={candleWidth} 
                  height={Math.max(bodyBottom - bodyTop, 1)} 
                  fill={color} 
                  rx={1}
                  style={{ 
                    transition: i === allCandles.length - 1 ? 'all 0.4s ease' : 'none',
                    filter: isHovered ? 'url(#glow)' : (i === allCandles.length - 1 ? 'url(#glow)' : 'none'),
                    opacity: isHovered ? 1 : 0.8
                  }}
                  className={i === allCandles.length - 1 ? 'animate-pulse' : ''}
                />
              </g>
            )
          })}

          {data.map((d, i) => (
            i % Math.ceil(data.length / 5) === 0 && (
              <text key={i} x={xScale(i)} y={chartHeight + 20} textAnchor="middle" fill="#4B5563" fontSize={10}>{d.label}</text>
            )
          ))}
          <text x={xScale(allCandles.length - 1)} y={chartHeight + 20} textAnchor="middle" fill="#10B981" fontSize={10} fontWeight="bold">Now</text>
        </g>
      </svg>

      <AnimatePresence>
        {hoverIdx !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-[200] pointer-events-none bg-[#1A2035] border border-[#1F2A40] rounded-[8px] p-2.5 shadow-2xl min-w-[140px]"
            style={{ left: mousePos.x > dims.width - 160 ? mousePos.x - 150 : mousePos.x + 15, top: 20 }}
          >
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-zinc-500 uppercase">{allCandles[hoverIdx].label}</span>
              <div className="grid grid-cols-2 gap-x-3 text-[10px]">
                <span className="text-zinc-400">O:</span><span className="text-white font-mono">{formatPrice(allCandles[hoverIdx].open)}</span>
                <span className="text-zinc-400">H:</span><span className="text-white font-mono">{formatPrice(allCandles[hoverIdx].high)}</span>
                <span className="text-zinc-400">L:</span><span className="text-white font-mono">{formatPrice(allCandles[hoverIdx].low)}</span>
                <span className={`font-bold font-mono ${allCandles[hoverIdx].close >= allCandles[hoverIdx].open ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>C: {formatPrice(allCandles[hoverIdx].close)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const CandlestickChart = () => {
  const [activePair, setActivePair] = useState('ETH/BTC')
  const [activeTime, setActiveTime] = useState('1H')
  const [isPairDropdownOpen, setIsPairDropdownOpen] = useState(false)
  const [hoveredCandle, setHoveredCandle] = useState(null)
  const dropdownRef = useRef(null)

  const config = useMemo(() => {
    switch(activeTime) {
      case '15m': return { count: 40, fmt: (i) => `${9 + Math.floor(i*15/60)}:${(i*15)%60 || '00'}`, vol: 0.001 }
      case '1H':  return { count: 30, fmt: (i) => `${8 + Math.floor(i/2)}:${(i%2)*30 || '00'}`, vol: 0.005 }
      case '4H':  return { count: 20, fmt: (i) => `Mon ${i*4}:00`, vol: 0.015 }
      case '1D':  return { count: 30, fmt: (i) => `Apr ${1+i}`, vol: 0.03 }
      case '1W':  return { count: 24, fmt: (i) => `W${i+1}`, vol: 0.08 }
      default: return { count: 30, fmt: (i) => `${8+i}:00`, vol: 0.005 }
    }
  }, [activeTime])

  const pairInfo = PAIRS_DATA[activePair]
  const staticData = useMemo(() => generateMockOHLC(config.count - 1, config.fmt, config.vol, pairInfo.price, pairInfo.range), [activePair, activeTime, config])
  
  const [liveCandle, setLiveCandle] = useState({ open: 0, high: 0, low: 0, close: 0, label: 'Now' })

  useEffect(() => {
    const last = staticData[staticData.length - 1]
    setLiveCandle({ open: last.close, high: last.close, low: last.close, close: last.close, label: 'Now' })
    const interval = setInterval(() => {
      setLiveCandle(prev => {
        const volatility = activePair.includes('BTC') && activePair.startsWith('SOL') ? 0.00002 : (prev.open * 0.0015)
        const change = (Math.random() - 0.48) * volatility
        const newClose = prev.close + change
        return { ...prev, high: Math.max(prev.high, newClose), low: Math.min(prev.low, newClose), close: newClose }
      })
    }, 800)
    return () => clearInterval(interval)
  }, [staticData, activePair])

  const formatHeaderPrice = (v) => `$${v.toLocaleString(undefined, { minimumFractionDigits: v < 1 ? 5 : 2, maximumFractionDigits: v < 1 ? 5 : 2 })}`
  const activeCandle = hoveredCandle || liveCandle
  const isBullish = activeCandle.close >= activeCandle.open

  return (
    <div className="bg-[#111827] border border-[#1F2A40] rounded-[12px] p-6 shadow-xl w-full overflow-hidden flex flex-col h-full relative">
      <div className="absolute top-6 right-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse shadow-[0_0_8px_#10B981]" />
        <span className="text-[10px] font-bold text-[#10B981] tracking-widest">LIVE</span>
      </div>

      <div className="flex justify-between items-center mb-6 pr-12">
        <div className="relative" ref={dropdownRef}>
          <div onClick={() => setIsPairDropdownOpen(!isPairDropdownOpen)} className="flex items-center gap-3 bg-[#1A2035] px-3 py-1.5 rounded-lg border border-[#1F2A40] cursor-pointer hover:border-[#6366F1] transition-all">
            <span className="text-sm font-bold text-white">{activePair}</span>
            <ChevronDown size={14} className={`text-zinc-500 transition-transform ${isPairDropdownOpen ? 'rotate-180' : ''}`} />
          </div>
          <AnimatePresence>
            {isPairDropdownOpen && (
              <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute left-0 mt-2 w-[180px] bg-[#1A2035] border border-[#1F2A40] rounded-[10px] p-2 shadow-2xl z-[100]">
                {Object.entries(PAIRS_DATA).map(([pair, info]) => (
                  <button key={pair} onClick={() => { setActivePair(pair); setIsPairDropdownOpen(false); }} className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[#111827] group transition-all">
                    <span className="text-xs font-bold text-white group-hover:text-[#6366F1]">{pair}</span>
                    <span className={`text-[10px] font-bold ${info.change >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>{info.change >= 0 ? '+' : ''}{info.change}%</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex gap-4">
          {['15m', '1H', '4H', '1D', '1W'].map((tab) => (
            <button key={tab} onClick={() => setActiveTime(tab)} className={`text-[11px] font-bold pb-1 transition-all ${activeTime === tab ? 'text-[#6366F1] border-b-2 border-[#6366F1]' : 'text-zinc-500 hover:text-zinc-300'}`}>{tab}</button>
          ))}
        </div>
      </div>

      <div className="flex items-end gap-4 mb-2">
        <h3 className={`text-3xl font-bold font-mono transition-colors duration-400 ${liveCandle.close >= liveCandle.open ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
          {formatHeaderPrice(liveCandle.close)}
        </h3>
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-bold px-2 py-0.5 rounded transition-all ${liveCandle.close >= liveCandle.open ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>
            {liveCandle.close >= liveCandle.open ? '+' : ''}{((liveCandle.close - liveCandle.open) / liveCandle.open * 100).toFixed(2)}%
          </span>
          <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">{activePair.replace('/', ' / ')}</span>
        </div>
      </div>

      <div className="flex gap-6 mb-6 text-[10px] font-mono border-b border-[#1F2A40] pb-4">
        <div className="flex gap-1.5"><span className="text-zinc-500">O:</span><span className="text-white">{formatHeaderPrice(activeCandle.open)}</span></div>
        <div className="flex gap-1.5"><span className="text-zinc-500">H:</span><span className="text-white">{formatHeaderPrice(activeCandle.high)}</span></div>
        <div className="flex gap-1.5"><span className="text-zinc-500">L:</span><span className="text-white">{formatHeaderPrice(activeCandle.low)}</span></div>
        <div className="flex gap-1.5"><span className="text-zinc-500">C:</span><span className={`font-bold ${isBullish ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>{formatHeaderPrice(activeCandle.close)}</span></div>
      </div>

      <div className="h-[280px] w-full">
        <CustomSVGChart data={staticData} height={280} liveCandle={liveCandle} onHover={setHoveredCandle} />
      </div>

      <div className="my-4">
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${isBullish ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>
          {isBullish ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isBullish ? 'Bullish Momentum' : 'Bearish Pressure'}
        </div>
      </div>

      <div className="h-[80px] w-full mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={[...staticData, liveCandle]}>
            <Bar dataKey="volume" radius={[2, 2, 0, 0]}>
              {[...staticData, liveCandle].map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.close >= entry.open ? '#10B981' : '#EF4444'} opacity={hoveredCandle && entry === hoveredCandle ? 1 : 0.6} />
              ))}
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default CandlestickChart
