import React, { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { toast } from 'react-hot-toast'

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { signUp } = useAuthStore()
  const navigate = useNavigate()

  const passwordStrength = useMemo(() => {
    if (!password) return { label: '', color: 'bg-zinc-800', width: '0%' }
    if (password.length < 6) return { label: 'Weak', color: 'bg-red-500', width: '33%' }
    if (password.length < 10) return { label: 'Medium', color: 'bg-amber-500', width: '66%' }
    return { label: 'Strong', color: 'bg-emerald-500', width: '100%' }
  }, [password])

  const passwordsMatch = !confirmPassword || password === confirmPassword

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!passwordsMatch) {
      toast.error('Passwords do not match')
      return
    }
    setIsSubmitting(true)
    try {
      await signUp(email, password)
      toast.success('Account created! Redirecting...')
      setTimeout(() => navigate('/dashboard'), 2000)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0E1A] flex items-center justify-center p-6">
      <div className="w-full max-w-[420px] bg-[#111827] border border-[#1F2A40] rounded-[12px] p-10 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-[#6366F1] rounded-full flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/20">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Crypthor</h1>
          <p className="text-zinc-500 text-sm mt-2">Create your account to get started.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Email</label>
            <input 
              type="email" 
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#1A2035] border border-[#1F2A40] rounded-[8px] py-3 px-4 text-white placeholder:text-zinc-600 outline-none focus:border-[#6366F1] transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1A2035] border border-[#1F2A40] rounded-[8px] py-3 px-4 text-white placeholder:text-zinc-600 outline-none focus:border-[#6366F1] transition-all pr-12"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {/* Strength Indicator */}
            {password && (
              <div className="mt-2">
                <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${passwordStrength.color}`} 
                    style={{ width: passwordStrength.width }} 
                  />
                </div>
                <p className="text-[10px] text-zinc-500 mt-1 font-bold uppercase tracking-wider">{passwordStrength.label}</p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Confirm Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full bg-[#1A2035] border rounded-[8px] py-3 px-4 text-white placeholder:text-zinc-600 outline-none transition-all ${
                !passwordsMatch ? 'border-red-500 focus:border-red-500' : 'border-[#1F2A40] focus:border-[#6366F1]'
              }`}
            />
            {!passwordsMatch && (
              <p className="text-red-500 text-[10px] mt-1 font-bold">Passwords do not match</p>
            )}
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting || !passwordsMatch || !password}
            className="w-full h-12 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-[8px] font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-8">
          Already have an account? <Link to="/login" className="text-[#6366F1] font-bold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
