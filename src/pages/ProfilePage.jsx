import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { Edit3, Calendar, Mail, ShieldCheck, Lock, CheckCircle2, BarChart2, TrendingUp, Clock, Trophy, Eye, EyeOff, Shield, LogIn, Download, Trash2, AlertTriangle } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

const ProfilePage = () => {
  const { user } = useAuthStore()
  
  // States
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || user?.email?.split('@')[0] || '')
  const [currentPass, setCurrentPass] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false })
  const [is2FAEnabled, setIs2FAEnabled] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  // Password Strength Logic
  const getStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: 'bg-zinc-800' }
    if (pass.length < 6) return { score: 1, label: 'Weak', color: 'bg-[#EF4444]' }
    if (pass.length < 10) return { score: 2, label: 'Fair', color: 'bg-orange-500' }
    if (pass.length < 14) return { score: 3, label: 'Good', color: 'bg-yellow-500' }
    return { score: 4, label: 'Strong', color: 'bg-[#10B981]' }
  }
  const strength = getStrength(newPass)

  // Handlers
  const handleSave = () => toast.success('Profile updated successfully')
  const handleUpdatePassword = () => {
    if (newPass !== confirmPass) {
      toast.error('Passwords do not match')
      return
    }
    toast.success('Password updated successfully')
    setNewPass(''); setConfirmPass(''); setCurrentPass('')
  }
  const handleExport = () => toast.loading('Preparing your data export...', { duration: 2000 })
  const handleDeleteAccount = () => {
    toast.error('Account deletion is disabled in demo mode')
    setIsDeleteModalOpen(false)
  }

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const memberSince = user?.created_at 
    ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Recently'
  const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  const StatCard = ({ icon: Icon, value, label, subLabel, iconColor, bgColor, valueColor = 'text-white' }) => (
    <div className="bg-[#1A2035] border border-[#1F2A40] rounded-[12px] p-5 flex flex-col gap-4 trading-stat-card">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bgColor} trading-stat-icon`}><Icon size={20} className={iconColor} /></div>
      <div className="space-y-1">
        <h4 className={`text-2xl font-bold ${valueColor} tracking-tight trading-stat-value`}>{value}</h4>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">{label}</p>
        <p className={`text-[11px] font-medium ${subLabel.includes('+') ? 'text-[#10B981]' : 'text-zinc-600'}`}>{subLabel}</p>
      </div>
    </div>
  )

  const PasswordInput = ({ label, value, onChange, show, onToggle }) => (
    <div className="space-y-1.5">
      <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">{label}</label>
      <div className="relative">
        <input 
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-[#1A2035] border border-[#1F2A40] focus:border-[#6366F1] rounded-lg px-3 py-2 text-sm text-white outline-none transition-all pr-10"
          placeholder="••••••••"
        />
        <button onClick={onToggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300">
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex-1 p-8 pt-24 min-h-screen bg-[#0B0E1A]">
      <style>{`
        .trading-stat-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          cursor: pointer;
        }
        .trading-stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(99, 102, 241, 0.15);
          border-color: rgba(99, 102, 241, 0.4) !important;
        }
        .trading-stat-card:hover .trading-stat-icon {
          transform: scale(1.15);
          transition: transform 0.2s ease;
        }
        .trading-stat-card:hover .trading-stat-value {
          color: #6366F1 !important;
          transition: color 0.2s ease;
        }
        @keyframes deleteGlow {
          0% { box-shadow: 0 0 6px rgba(239, 68, 68, 0.3), 0 0 12px rgba(239, 68, 68, 0.15); }
          50% { box-shadow: 0 0 14px rgba(239, 68, 68, 0.7), 0 0 28px rgba(239, 68, 68, 0.35); }
          100% { box-shadow: 0 0 6px rgba(239, 68, 68, 0.3), 0 0 12px rgba(239, 68, 68, 0.15); }
        }
        .delete-btn-glow {
          animation: deleteGlow 2s ease-in-out infinite;
        }
        .delete-btn-glow:hover {
          transform: scale(1.02);
          transition: transform 0.2s ease;
        }
      `}</style>
      <div className="max-w-5xl mx-auto space-y-6 pb-12">
        
        {/* Header Section */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">My Profile</h1>
          <p className="text-zinc-500 text-sm font-medium">Manage your account and preferences</p>
        </div>

        {/* Identity Card */}
        <div className="bg-[#111827] border border-[#1F2A40] rounded-[16px] p-8 shadow-xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-500/20">{initials}</div>
            <div className="flex flex-col items-center md:items-start gap-1">
              <h2 className="text-2xl font-bold text-white tracking-tight">{displayName}</h2>
              <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium"><Mail size={14} className="text-zinc-500" />{user?.email}</div>
              <div className="mt-3 flex items-center gap-4">
                <div className="bg-[#6366F1]/20 text-[#6366F1] border border-[#6366F1]/50 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm shadow-indigo-500/10"><ShieldCheck size={12} />PRO TRADER</div>
                <div className="flex items-center gap-1.5 text-zinc-500 text-sm font-medium"><Calendar size={14} /><span className="opacity-80">Member since {memberSince}</span></div>
              </div>
            </div>
          </div>
          <button className="flex items-center gap-2 border border-[#6366F1] text-[#6366F1] hover:bg-[#6366F1] hover:text-white px-6 py-2.5 rounded-[10px] font-bold text-sm transition-all active:scale-95 group">
            <Edit3 size={16} className="group-hover:rotate-12 transition-transform" />Edit Profile
          </button>
        </div>

        {/* Personal Information Card */}
        <div className="bg-[#111827] border border-[#1F2A40] rounded-[16px] p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-8"><div className="w-1 h-5 bg-[#6366F1] rounded-full" /><h3 className="text-lg font-semibold text-white">Personal Information</h3></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-zinc-500 uppercase tracking-widest">Full Name</label>
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-[#1A2035] border border-[#1F2A40] focus:border-[#6366F1] rounded-lg px-4 py-2.5 text-white outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-zinc-500 uppercase tracking-widest">Username</label>
              <div className="flex items-center justify-between bg-[#1A2035]/50 border border-[#1F2A40] rounded-lg px-4 py-2.5 cursor-not-allowed group"><span className="text-zinc-400 font-medium italic">@{user?.email?.split('@')[0]}</span><Lock size={14} className="text-zinc-600" /></div>
            </div>
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-zinc-500 uppercase tracking-widest">Email Address</label>
              <div className="flex items-center justify-between bg-[#1A2035]/50 border border-[#1F2A40] rounded-lg px-4 py-2.5 cursor-not-allowed"><div className="flex items-center gap-2"><Mail size={14} className="text-zinc-600" /><span className="text-zinc-400 font-medium">{user?.email}</span></div><div className="flex items-center gap-1.5 bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold px-2 py-0.5 rounded-md border border-[#10B981]/20"><CheckCircle2 size={10} />VERIFIED</div></div>
            </div>
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-zinc-500 uppercase tracking-widest">Account Type</label>
              <div className="flex items-center pt-1"><div className="bg-[#6366F1]/20 text-[#6366F1] border border-[#6366F1]/50 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm shadow-indigo-500/10">PRO TRADER</div></div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-[#1F2A40] flex justify-end"><button onClick={handleSave} className="bg-[#6366F1] hover:bg-[#4F46E5] text-white px-8 py-2.5 rounded-[10px] font-bold text-sm transition-all shadow-lg shadow-indigo-500/20 active:scale-95">Save Changes</button></div>
        </div>

        {/* Trading Statistics Card */}
        <div className="bg-[#111827] border border-[#1F2A40] rounded-[16px] p-8 shadow-xl">
          <div className="flex flex-col gap-1 mb-8"><div className="flex items-center gap-3"><div className="w-1 h-5 bg-[#6366F1] rounded-full" /><h3 className="text-lg font-semibold text-white">Trading Statistics</h3></div><p className="text-zinc-500 text-sm font-medium ml-4">Your trading performance overview</p></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={BarChart2} value="284" label="Total Trades" subLabel="+12 this month" iconColor="text-[#6366F1]" bgColor="bg-[#6366F1]/15" />
            <StatCard icon={TrendingUp} value="68.4%" label="Win Rate" subLabel="+2.1% vs last month" iconColor="text-[#10B981]" bgColor="bg-[#10B981]/15" valueColor="text-[#10B981]" />
            <StatCard icon={Clock} value="4.2d" label="Avg Hold Time" subLabel="Across all positions" iconColor="text-[#F59E0B]" bgColor="bg-[#F59E0B]/15" />
            <StatCard icon={Trophy} value="SOL" label="Best Performer" subLabel="+184.2% all time" iconColor="text-[#F59E0B]" bgColor="bg-[#F59E0B]/15" />
          </div>
        </div>

        {/* Bottom Row: Security & Danger Zone */}
        <div className="flex flex-col lg:flex-row items-start gap-5">
          {/* Account Security Card */}
          <div className="flex-1 bg-[#111827] border border-[#1F2A40] rounded-[16px] p-5 shadow-xl flex flex-col">
            <div className="flex flex-col gap-1 mb-6"><div className="flex items-center gap-3"><div className="w-1 h-5 bg-[#6366F1] rounded-full" /><h3 className="text-base font-semibold text-white">Account Security</h3></div><p className="text-zinc-500 text-[12px] font-medium ml-4">Manage password and settings</p></div>
            
            <div className="space-y-4 flex-1">
              <h4 className="text-[13px] font-bold text-white tracking-tight">Change Password</h4>
              <div className="space-y-3">
                <PasswordInput label="Current Password" value={currentPass} onChange={setCurrentPass} show={showPass.current} onToggle={() => setShowPass(p => ({...p, current: !p.current}))} />
                <div className="space-y-3">
                  <PasswordInput label="New Password" value={newPass} onChange={setNewPass} show={showPass.new} onToggle={() => setShowPass(p => ({...p, new: !p.new}))} />
                  <div className="space-y-1.5">
                    <div className="flex gap-1 h-1">{[1, 2, 3, 4].map(i => (<div key={i} className={`flex-1 rounded-full transition-all duration-500 ${i <= strength.score ? strength.color : 'bg-zinc-800'}`} />))}</div>
                    {strength.label && <p className="text-[9px] font-bold uppercase tracking-wider text-right" style={{ color: strength.color.replace('bg-', '') }}>{strength.label}</p>}
                  </div>
                </div>
                <PasswordInput label="Confirm New Password" value={confirmPass} onChange={setConfirmPass} show={showPass.confirm} onToggle={() => setShowPass(p => ({...p, confirm: !p.confirm}))} />
              </div>
              <div className="flex justify-end pt-2">
                <button onClick={handleUpdatePassword} className="bg-[#6366F1] hover:bg-[#4F46E5] text-white px-5 py-2 rounded-lg font-bold text-xs transition-all shadow-lg shadow-indigo-500/20 active:scale-95">Update Password</button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#1F2A40] space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1]"><Shield size={16} /></div>
                  <div className="flex flex-col"><span className="text-[13px] font-bold text-white">2FA</span><span className="text-[11px] text-zinc-500">Extra security layer</span></div>
                </div>
                <div onClick={() => setIs2FAEnabled(!is2FAEnabled)} className={`w-10 h-5 rounded-full p-0.5 cursor-pointer transition-all duration-300 ${is2FAEnabled ? 'bg-[#10B981]' : 'bg-[#1F2A40]'}`}><motion.div animate={{ x: is2FAEnabled ? 20 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-sm" /></div>
              </div>
              <div className="flex items-center justify-between"><div className="flex items-center gap-3 text-zinc-500"><LogIn size={16} /><span className="text-[11px] font-bold uppercase tracking-widest">Last Login</span></div><span className="text-[12px] text-white">Today, 12:44 PM</span></div>
            </div>
          </div>

          {/* Danger Zone Card */}
          <div className="flex-1 bg-[#111827] border border-[#EF4444] rounded-[16px] p-5 shadow-xl shadow-red-500/5 flex flex-col">
            <div className="flex flex-col gap-1 mb-6"><div className="flex items-center gap-3"><div className="w-1 h-5 bg-[#EF4444] rounded-full" /><h3 className="text-base font-semibold text-[#EF4444]">Danger Zone</h3></div><p className="text-zinc-500 text-[12px] font-medium ml-4">Irreversible account actions</p></div>

            <div className="space-y-6 flex-1">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-400"><Download size={16} /></div>
                  <div className="flex flex-col"><span className="text-[13px] font-bold text-white">Export Data</span><span className="text-[11px] text-zinc-500">CSV portfolio history</span></div>
                </div>
                <button onClick={handleExport} className="w-full border border-[#6366F1] text-[#6366F1] hover:bg-[#6366F1] hover:text-white py-1.5 rounded-lg font-bold text-xs transition-all">Export Data</button>
              </div>

              <div className="h-px bg-[#1F2A40]" />

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EF4444]/10 flex items-center justify-center text-[#EF4444]"><Trash2 size={16} /></div>
                  <div className="flex flex-col"><span className="text-[13px] font-bold text-[#EF4444]">Delete Account</span><span className="text-[11px] text-zinc-500">Permanently remove data</span></div>
                </div>
                <button onClick={() => setIsDeleteModalOpen(true)} className="w-full bg-[#EF4444] hover:bg-red-600 text-white py-2 rounded-lg font-bold text-xs transition-all shadow-lg shadow-red-500/20 delete-btn-glow">Delete Account</button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsDeleteModalOpen(false)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-[420px] bg-[#111827] border border-[#EF4444] rounded-[16px] p-8 shadow-2xl overflow-hidden">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EF4444]/10 flex items-center justify-center text-[#EF4444] mb-2"><AlertTriangle size={40} /></div>
                <h3 className="text-xl font-bold text-white">Delete Account?</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">This will permanently delete your account, portfolio data, and watchlist. This action cannot be undone.</p>
                <div className="flex items-center gap-3 w-full pt-4">
                  <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 px-6 py-3 border border-[#1F2A40] text-zinc-400 font-bold text-sm rounded-lg hover:bg-zinc-800 transition-all">Cancel</button>
                  <button onClick={handleDeleteAccount} className="flex-1 px-6 py-3 bg-[#EF4444] text-white font-bold text-sm rounded-lg hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">Yes, Delete</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ProfilePage
