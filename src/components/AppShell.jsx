import React from 'react'
import { Home, User, MessageCircle, Users, Plus } from 'lucide-react'
import Button from './Button'

const AppShell = ({ children, currentPage, onPageChange, onPostGig }) => {
  const navItems = [
    { id: 'tasks', icon: Home, label: 'Tasks' },
    { id: 'projects', icon: Users, label: 'Projects' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'profile', icon: User, label: 'Profile' }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-primary px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <span className="text-bg font-bold text-sm">G</span>
            </div>
            <h1 className="text-xl font-bold text-text-primary">GigFlow</h1>
          </div>
          <Button
            variant="primary"
            onClick={onPostGig}
            className="flex items-center space-x-1"
          >
            <Plus size={16} />
            <span>Post</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6 max-w-lg mx-auto pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-primary">
        <div className="max-w-lg mx-auto flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex-1 flex flex-col items-center py-2 px-1 transition-fast ${
                currentPage === item.id
                  ? 'text-accent'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <item.icon size={20} />
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

export default AppShell