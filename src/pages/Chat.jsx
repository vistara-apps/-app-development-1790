import React, { useState } from 'react'
import { Send, ArrowLeft } from 'lucide-react'
import Card from '../components/Card'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import Input from '../components/Input'
import { useApp } from '../context/AppContext'

const Chat = () => {
  const { chatRooms, user } = useApp()
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState({
    '1': [
      { id: 1, senderId: '2', senderName: 'Maria Santos', content: 'Hi! I saw you\'re interested in the website design gig?', timestamp: '10:15 AM' },
      { id: 2, senderId: '1', senderName: 'John Doe', content: 'Yes! I\'d love to help with your coffee shop website. I have experience with modern web design.', timestamp: '10:20 AM' },
      { id: 3, senderId: '2', senderName: 'Maria Santos', content: 'Perfect! Can we meet this week to discuss the details?', timestamp: '10:25 AM' },
      { id: 4, senderId: '1', senderName: 'John Doe', content: 'Sounds great! When can we start?', timestamp: '10:30 AM' }
    ],
    '2': [
      { id: 1, senderId: '3', senderName: 'Sarah Kim', content: 'Hey! Thanks for offering the React mentoring session.', timestamp: 'Yesterday 3:00 PM' },
      { id: 2, senderId: '1', senderName: 'John Doe', content: 'You\'re welcome! I\'m always happy to help fellow developers.', timestamp: 'Yesterday 3:15 PM' },
      { id: 3, senderId: '3', senderName: 'Sarah Kim', content: 'Thanks for the React tips!', timestamp: 'Yesterday 4:00 PM' }
    ]
  })

  const sendMessage = () => {
    if (!message.trim() || !selectedRoom) return

    const newMessage = {
      id: Date.now(),
      senderId: user.userId,
      senderName: user.displayName,
      content: message.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => ({
      ...prev,
      [selectedRoom.roomId]: [...(prev[selectedRoom.roomId] || []), newMessage]
    }))

    setMessage('')
  }

  if (selectedRoom) {
    const roomMessages = messages[selectedRoom.roomId] || []
    
    return (
      <div className="space-y-4">
        {/* Chat Header */}
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedRoom(null)}
            className="p-2"
          >
            <ArrowLeft size={16} />
          </Button>
          <div className="flex items-center space-x-2">
            <Avatar 
              fallback={selectedRoom.participants.find(p => p !== user.displayName)?.charAt(0)} 
              size="sm" 
            />
            <div>
              <h3 className="font-semibold text-text-primary">
                {selectedRoom.participants.find(p => p !== user.displayName)}
              </h3>
              <p className="text-xs text-text-secondary">Online now</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <Card className="p-4 min-h-96 max-h-96 overflow-y-auto">
          <div className="space-y-3">
            {roomMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.senderId === user.userId ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    msg.senderId === user.userId
                      ? 'bg-accent text-bg'
                      : 'bg-primary text-text-primary'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-xs mt-1 ${
                    msg.senderId === user.userId ? 'text-bg opacity-70' : 'text-text-secondary'
                  }`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Message Input */}
        <div className="flex space-x-2">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1"
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          />
          <Button onClick={sendMessage} className="p-3">
            <Send size={16} />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-text-primary mb-2">Messages</h2>
        <p className="text-text-secondary">Chat with collaborators and gig partners</p>
      </div>

      {/* Chat List */}
      <div className="space-y-3">
        {chatRooms.map((room) => (
          <Card
            key={room.roomId}
            className="p-4 cursor-pointer hover:bg-opacity-60"
            onClick={() => setSelectedRoom(room)}
          >
            <div className="flex items-center space-x-3">
              <Avatar 
                fallback={room.participants.find(p => p !== user.displayName)?.charAt(0)} 
                size="md" 
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-text-primary truncate">
                    {room.participants.find(p => p !== user.displayName)}
                  </h3>
                  <span className="text-xs text-text-secondary">{room.lastMessageTime}</span>
                </div>
                <p className="text-sm text-text-secondary truncate">{room.lastMessage}</p>
              </div>
              {room.unreadCount > 0 && (
                <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-xs text-bg font-medium">{room.unreadCount}</span>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {chatRooms.length === 0 && (
        <div className="text-center py-8">
          <p className="text-text-secondary">No conversations yet. Start by expressing interest in a task!</p>
        </div>
      )}
    </div>
  )
}

export default Chat