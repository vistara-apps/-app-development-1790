import React, { useState } from 'react'
import { Edit3, Star, MapPin, ExternalLink } from 'lucide-react'
import Card from '../components/Card'
import Tag from '../components/Tag'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import Input from '../components/Input'
import { useApp } from '../context/AppContext'

const Profile = () => {
  const { user, setUser } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(user)
  const [newSkill, setNewSkill] = useState('')

  const handleSave = () => {
    setUser(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(user)
    setIsEditing(false)
  }

  const addSkill = () => {
    if (newSkill.trim() && !editData.skills.includes(newSkill.trim())) {
      setEditData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }))
      setNewSkill('')
    }
  }

  const removeSkill = (skill) => {
    setEditData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }))
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex items-start space-x-4">
          <Avatar src={user.profilePictureUrl} alt={user.displayName} size="xl" />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-xl font-semibold text-text-primary">{user.displayName}</h2>
                <p className="text-text-secondary text-sm">{user.farcasterId}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center space-x-1"
              >
                <Edit3 size={14} />
                <span>{isEditing ? 'Cancel' : 'Edit'}</span>
              </Button>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
              <div className="flex items-center space-x-1">
                <Star size={14} className="text-accent" />
                <span>{user.reputationScore}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin size={14} />
                <span>{user.location}</span>
              </div>
            </div>

            {isEditing ? (
              <Input
                value={editData.bio}
                onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Tell others about yourself..."
                multiline
                rows={2}
              />
            ) : (
              <p className="text-text-secondary text-sm">{user.bio}</p>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex space-x-2 mt-4">
            <Button onClick={handleSave}>Save Changes</Button>
            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
          </div>
        )}
      </Card>

      {/* Skills Section */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Skills</h3>
        </div>

        {isEditing && (
          <div className="flex space-x-2 mb-4">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill..."
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
            />
            <Button onClick={addSkill}>Add</Button>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {(isEditing ? editData.skills : user.skills).map((skill) => (
            <div key={skill} className="relative">
              <Tag variant="skill">{skill}</Tag>
              {isEditing && (
                <button
                  onClick={() => removeSkill(skill)}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Location Section */}
      {isEditing && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Location</h3>
          <Input
            value={editData.location}
            onChange={(e) => setEditData(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Your location..."
          />
        </Card>
      )}

      {/* Connection Info */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Connections</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Farcaster Profile</span>
            <div className="flex items-center space-x-2">
              <span className="text-text-primary">{user.farcasterId}</span>
              <ExternalLink size={14} className="text-accent" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Reputation Score</span>
            <div className="flex items-center space-x-1">
              <Star size={14} className="text-accent" />
              <span className="text-text-primary">{user.reputationScore}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Profile