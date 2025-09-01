import React, { useState } from 'react'
import AppShell from './components/AppShell'
import TaskBoard from './pages/TaskBoard'
import Profile from './pages/Profile'
import Chat from './pages/Chat'
import Projects from './pages/Projects'
import PostGig from './pages/PostGig'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentPage, setCurrentPage] = useState('tasks')
  const [showPostGig, setShowPostGig] = useState(false)

  const renderPage = () => {
    if (showPostGig) {
      return <PostGig onClose={() => setShowPostGig(false)} />
    }

    switch (currentPage) {
      case 'tasks':
        return <TaskBoard />
      case 'profile':
        return <Profile />
      case 'chat':
        return <Chat />
      case 'projects':
        return <Projects />
      default:
        return <TaskBoard />
    }
  }

  return (
    <AppProvider>
      <AppShell 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        onPostGig={() => setShowPostGig(true)}
      >
        {renderPage()}
      </AppShell>
    </AppProvider>
  )
}

export default App