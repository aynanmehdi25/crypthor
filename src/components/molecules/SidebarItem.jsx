import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { clsx } from 'clsx'

const SidebarItem = ({ icon: Icon, label, href }) => {
  const location = useLocation()
  const isActive = location.pathname === href

  return (
    <Link
      to={href}
      className={clsx(
        'flex items-center gap-3 px-4 py-3 rounded-10px transition-all duration-200 group',
        isActive 
          ? 'bg-brand-lime text-brand-black glow-lime' 
          : 'text-zinc-400 hover:text-white hover:bg-white/5'
      )}
    >
      <Icon size={20} className={clsx(
        'transition-colors',
        isActive ? 'text-brand-black' : 'group-hover:text-brand-lime'
      )} />
      <span className="font-medium text-sm tracking-wide">{label}</span>
    </Link>
  )
}

export default SidebarItem
