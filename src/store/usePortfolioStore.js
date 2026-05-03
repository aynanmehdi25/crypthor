import { create } from 'zustand'
import { supabase } from '../lib/supabaseClient'
import { toast } from 'react-hot-toast'

export const usePortfolioStore = create((set, get) => ({
  holdings: [],
  loading: false,
  error: null,

  fetchHoldings: async () => {
    set({ loading: true })
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      set({ holdings: data, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      toast.error('Failed to load portfolio')
    }
  },

  addHolding: async (coinData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      const { error } = await supabase
        .from('portfolios')
        .insert([{ ...coinData, user_id: user.id }])
      
      if (error) throw error
      await get().fetchHoldings()
      toast.success('Position added to portfolio')
    } catch (error) {
      toast.error('Failed to add position')
      throw error
    }
  },

  removeHolding: async (id) => {
    try {
      const { error } = await supabase
        .from('portfolios')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      await get().fetchHoldings()
      toast.success('Position removed')
    } catch (error) {
      toast.error('Failed to remove position')
      throw error
    }
  }
}))
