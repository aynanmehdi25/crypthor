import { create } from 'zustand'
import { supabase } from '../lib/supabaseClient'
import { toast } from 'react-hot-toast'

export const useWatchlistStore = create((set, get) => ({
  watchlist: [],
  loading: false,
  error: null,

  fetchWatchlist: async () => {
    set({ loading: true })
    try {
      const { data, error } = await supabase
        .from('watchlist')
        .select('*')
        .order('added_at', { ascending: false })
      
      if (error) throw error
      set({ watchlist: data, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      toast.error('Failed to load watchlist')
    }
  },

  addToWatchlist: async (coinData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      const { error } = await supabase
        .from('watchlist')
        .insert([{ ...coinData, user_id: user.id }])
      
      if (error) throw error
      await get().fetchWatchlist()
      toast.success(`${coinData.ticker} added to watchlist`)
    } catch (error) {
      toast.error('Failed to add to watchlist')
      throw error
    }
  },

  removeFromWatchlist: async (id) => {
    try {
      const { error } = await supabase
        .from('watchlist')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      await get().fetchWatchlist()
      toast.success('Removed from watchlist')
    } catch (error) {
      toast.error('Failed to remove from watchlist')
      throw error
    }
  }
}))
