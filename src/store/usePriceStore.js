import { create } from 'zustand'
import initialCoins from '../data/coins.json'

// Hardcoded initial prices to ensure stability
const INITIAL_PRICES = {
  'solana': 148.92,
  'ethereum': 2420.55,
  'bitcoin': 62340.18
}

const stabilizedCoins = initialCoins.map(coin => ({
  ...coin,
  price: INITIAL_PRICES[coin.id] || coin.price,
  prevPrice: INITIAL_PRICES[coin.id] || coin.price // Initialize prevPrice to prevent NaN
}))

export const usePriceStore = create((set) => ({
  coins: stabilizedCoins,
  globalStats: {
    marketCap: 2410000000000,
    volume24h: 89400000000,
    btcDominance: 52.4,
    activeCoins: 22847
  },
  
  updatePrices: () => set((state) => ({
    coins: state.coins.map(coin => {
      const prevPrice = coin.price || 1 // Guard against zero/undefined
      const fluctuation = 1 + (Math.random() * 0.01 - 0.005)
      const newPrice = Number((coin.price * fluctuation).toFixed(2))
      
      // Calculate percentage change safely
      const ch24h = prevPrice ? Number((((newPrice - prevPrice) / prevPrice) * 100).toFixed(2)) : 0
      
      return {
        ...coin,
        prevPrice: prevPrice,
        price: newPrice,
        ch24h: isNaN(ch24h) ? 0 : ch24h
      }
    }),
    globalStats: {
      ...state.globalStats,
      marketCap: state.globalStats.marketCap * (1 + (Math.random() * 0.002 - 0.001)),
      volume24h: state.globalStats.volume24h * (1 + (Math.random() * 0.004 - 0.002)),
      btcDominance: Number((state.globalStats.btcDominance + (Math.random() * 0.04 - 0.02)).toFixed(2))
    }
  })),
}))

setInterval(() => {
  usePriceStore.getState().updatePrices()
}, 3000)
