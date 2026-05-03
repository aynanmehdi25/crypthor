import React from 'react'
import Sidebar from './Sidebar'

const AppShell = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-brand-black font-sans text-white">
      <Sidebar />
      <main className="flex-1 ml-[280px] p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}

export default AppShell
