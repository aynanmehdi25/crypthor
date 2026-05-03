import React, { useState, useRef, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BarChart3, ArrowLeftRight, Settings, LogOut, User, ChevronUp, Briefcase } from 'lucide-react'
import { useAuthStore } from '../../store/useAuthStore'
import { toast } from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

const SidebarLink = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => `
      flex items-center gap-3 px-4 py-3 rounded-[10px] transition-all duration-300 group
      ${isActive ? 'bg-[#6366F1] text-white shadow-lg shadow-indigo-500/20' : 'text-zinc-500 hover:bg-[#1A2035] hover:text-zinc-300'}
    `}
  >
    <Icon size={20} className="group-hover:scale-110 transition-transform" />
    <span className="font-bold text-sm">{label}</span>
  </NavLink>
)

const Sidebar = () => {
  const { signOut, user } = useAuthStore()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    await signOut()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const comingSoon = (feature) => {
    toast.success(`${feature} coming soon!`)
    setShowMenu(false)
  }

  return (
    <div className="w-64 h-screen bg-[#09090b] border-r border-[#1F2A40] flex flex-col p-6 fixed left-0 top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-8 h-8 bg-[#6366F1] rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="text-white font-bold text-lg">C</span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Crypthor</h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 flex-1">
        <SidebarLink to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
        <SidebarLink to="/market" icon={BarChart3} label="Market" />
        <SidebarLink to="/exchange" icon={ArrowLeftRight} label="Exchange" />
        <SidebarLink to="/portfolio" icon={Briefcase} label="Portfolio" />
      </nav>

      {/* Profile Section */}
      <div className="relative" ref={menuRef}>
        <AnimatePresence>
          {showMenu && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-full left-0 w-full mb-4 bg-[#1A2035] border border-[#1F2A40] rounded-[10px] p-2 shadow-2xl z-50"
            >
              <button 
                onClick={() => {
                  navigate('/profile')
                  setShowMenu(false)
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-zinc-400 hover:text-white hover:bg-[#6366F1]/10 rounded-md transition-all"
              >
                <User size={16} /> View Profile
              </button>
              <button 
                onClick={() => comingSoon('Settings')}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-zinc-400 hover:text-white hover:bg-[#6366F1]/10 rounded-md transition-all"
              >
                <Settings size={16} /> Account Settings
              </button>
              <div className="h-px bg-[#1F2A40] my-2 mx-2" />
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-[#EF4444] hover:bg-red-500/10 rounded-md transition-all"
              >
                <LogOut size={16} /> Logout
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setShowMenu(!showMenu)}
          className={`w-full flex items-center justify-between p-3 rounded-[12px] transition-all duration-300 border ${
            showMenu ? 'bg-[#1A2035] border-[#6366F1]' : 'bg-[#111827] border-[#1F2A40] hover:bg-[#1A2035]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center overflow-hidden">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'default'}`} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start overflow-hidden">
              <span className="text-sm font-bold text-white truncate w-24 text-left">
                {user?.email?.split('@')[0] || 'Violeta Chelsea'}
              </span>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Pro Trader</span>
            </div>
          </div>
          <ChevronUp size={16} className={`text-zinc-500 transition-transform duration-300 ${showMenu ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  )
}

export default Sidebar
