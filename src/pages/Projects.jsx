import React, { useState } from 'react'
import { Users, Plus, Calendar } from 'lucide-react'
import Card from '../components/Card'
import Tag from '../components/Tag'
import Button from '../components/Button'
import Input from '../components/Input'
import { useApp } from '../context/AppContext'

const Projects = () => {
  const { projects, addProject, joinProject, user } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skillsNeeded: []
  })
  const [newSkill, setNewSkill] = useState('')

  const handleSubmit = () => {
    if (formData.title.trim() && formData.description.trim()) {
      addProject(formData)
      setFormData({ title: '', description: '', skillsNeeded: [] })
      setShowForm(false)
    }
  }

  const addSkill = () => {
    if (newSkill.trim() && !formData.skillsNeeded.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skillsNeeded: [...prev.skillsNeeded, newSkill.trim()]
      }))
      setNewSkill('')
    }
  }

  const removeSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      skillsNeeded: prev.skillsNeeded.filter(s => s !== skill)
    }))
  }

  const handleJoinProject = (projectId) => {
    joinProject(projectId)
  }

  if (showForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-text-primary">Create Project</h2>
          <Button variant="outline" onClick={() => setShowForm(false)}>
            Cancel
          </Button>
        </div>

        <Card className="p-6">
          <div className="space-y-4">
            <Input
              label="Project Title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="What are you building?"
            />

            <Input
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your project and what you're looking for..."
              multiline
              rows={4}
            />

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Skills Needed
              </label>
              <div className="flex space-x-2 mb-3">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill..."
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                />
                <Button variant="outline" onClick={addSkill}>Add</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skillsNeeded.map((skill) => (
                  <div key={skill} className="relative">
                    <Tag variant="skill">{skill}</Tag>
                    <button
                      onClick={() => removeSkill(skill)}
                      className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={handleSubmit} className="w-full">
              Create Project
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">Collaborative Projects</h2>
          <p className="text-text-secondary">Join teams and build something amazing together</p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-1"
        >
          <Plus size={16} />
          <span>New Project</span>
        </Button>
      </div>

      {/* Project List */}
      <div className="space-y-4">
        {projects.map((project) => (
          <Card key={project.projectId} className="p-4">
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary mb-1">{project.title}</h3>
                  <div className="flex items-center space-x-2 text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <Calendar size={12} />
                      <span>Created {project.createdAt}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Users size={12} />
                      <span>{project.participants.length} members</span>
                    </div>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-sm text-xs font-medium ${
                  project.status === 'active' 
                    ? 'bg-green-500 bg-opacity-20 text-green-400'
                    : 'bg-accent bg-opacity-20 text-accent'
                }`}>
                  {project.status}
                </div>
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Skills Needed */}
              <div>
                <p className="text-xs text-text-secondary mb-2">Skills needed:</p>
                <div className="flex flex-wrap gap-2">
                  {project.skillsNeeded.map((skill) => (
                    <Tag key={skill} variant="skill">{skill}</Tag>
                  ))}
                </div>
              </div>

              {/* Participants */}
              <div>
                <p className="text-xs text-text-secondary mb-2">Team members:</p>
                <div className="flex flex-wrap gap-1">
                  {project.participants.map((participant) => (
                    <span key={participant} className="text-xs bg-primary px-2 py-1 rounded-sm text-text-primary">
                      {participant}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              {!project.participants.includes(user.displayName) && (
                <div className="pt-2">
                  <Button
                    size="sm"
                    onClick={() => handleJoinProject(project.projectId)}
                  >
                    Join Project
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-8">
          <p className="text-text-secondary">No projects yet. Create the first one!</p>
        </div>
      )}
    </div>
  )
}

export default Projects