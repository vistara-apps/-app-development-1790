import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    farcasterId: '@johndoe',
    displayName: 'John Doe',
    bio: 'Full-stack developer passionate about local community building',
    skills: ['React', 'Node.js', 'Design', 'Photography'],
    location: 'San Francisco, CA',
    profilePictureUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    reputationScore: 4.8
  })

  const [tasks, setTasks] = useState([
    {
      taskId: '1',
      posterId: '2',
      title: 'Website Design for Local Cafe',
      description: 'Looking for someone to help design a modern website for my coffee shop. Need someone with good design sense and basic web development skills.',
      location: 'Mission District, SF',
      skillsRequired: ['Design', 'Web Development'],
      dueDate: '2024-01-20',
      paymentAmount: 150,
      status: 'open',
      createdAt: '2024-01-10',
      posterName: 'Maria Santos',
      posterAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      taskId: '2',
      posterId: '3',
      title: 'Event Photography Helper',
      description: 'Need an assistant photographer for a local community event this weekend. Great opportunity to build your portfolio!',
      location: 'Golden Gate Park, SF',
      skillsRequired: ['Photography', 'Event Management'],
      dueDate: '2024-01-15',
      paymentAmount: 0,
      status: 'open',
      createdAt: '2024-01-11',
      posterName: 'Alex Chen',
      posterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      taskId: '3',
      posterId: '4',
      title: 'React Mentoring Session',
      description: 'Offering free mentoring sessions for beginners learning React. Let\'s code together and build something cool!',
      location: 'SOMA, SF',
      skillsRequired: ['React', 'JavaScript'],
      dueDate: '2024-01-25',
      paymentAmount: 0,
      status: 'open',
      createdAt: '2024-01-12',
      posterName: 'Sarah Kim',
      posterAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ])

  const [projects, setProjects] = useState([
    {
      projectId: '1',
      title: 'Community Garden App',
      description: 'Building a mobile app to help coordinate our local community garden. Looking for developers and designers to collaborate!',
      skillsNeeded: ['React Native', 'UI/UX Design', 'Backend'],
      participants: ['John Doe', 'Maria Santos'],
      status: 'active',
      createdAt: '2024-01-08'
    },
    {
      projectId: '2',
      title: 'Local Business Directory',
      description: 'Creating a comprehensive directory of local businesses with reviews and recommendations.',
      skillsNeeded: ['Web Development', 'Data Collection', 'Content Writing'],
      participants: ['Alex Chen'],
      status: 'recruiting',
      createdAt: '2024-01-10'
    }
  ])

  const [chatRooms, setChatRooms] = useState([
    {
      roomId: '1',
      taskId: '1',
      participants: ['John Doe', 'Maria Santos'],
      lastMessage: 'Sounds great! When can we start?',
      lastMessageTime: '10:30 AM',
      unreadCount: 2
    },
    {
      roomId: '2',
      connectionId: '1',
      participants: ['John Doe', 'Sarah Kim'],
      lastMessage: 'Thanks for the React tips!',
      lastMessageTime: 'Yesterday',
      unreadCount: 0
    }
  ])

  const addTask = (task) => {
    const newTask = {
      ...task,
      taskId: Date.now().toString(),
      posterId: user.userId,
      status: 'open',
      createdAt: new Date().toISOString().split('T')[0],
      posterName: user.displayName,
      posterAvatar: user.profilePictureUrl
    }
    setTasks(prev => [newTask, ...prev])
  }

  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now().toString(),
      participants: [user.displayName],
      status: 'recruiting',
      createdAt: new Date().toISOString().split('T')[0]
    }
    setProjects(prev => [newProject, ...prev])
  }

  const joinProject = (projectId) => {
    setProjects(prev => prev.map(project => 
      project.projectId === projectId 
        ? { ...project, participants: [...project.participants, user.displayName] }
        : project
    ))
  }

  const value = {
    user,
    setUser,
    tasks,
    setTasks,
    projects,
    setProjects,
    chatRooms,
    setChatRooms,
    addTask,
    addProject,
    joinProject
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}