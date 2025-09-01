import React, { useState } from 'react'
import { X } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Tag from '../components/Tag'
import { useApp } from '../context/AppContext'

const PostGig = ({ onClose }) => {
  const { addTask } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    skillsRequired: [],
    dueDate: '',
    paymentAmount: 0
  })
  const [newSkill, setNewSkill] = useState('')

  const handleSubmit = () => {
    if (formData.title.trim() && formData.description.trim() && formData.location.trim()) {
      addTask(formData)
      onClose()
    }
  }

  const addSkill = () => {
    if (newSkill.trim() && !formData.skillsRequired.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skillsRequired: [...prev.skillsRequired, newSkill.trim()]
      }))
      setNewSkill('')
    }
  }

  const removeSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      skillsRequired: prev.skillsRequired.filter(s => s !== skill)
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-text-primary">Post a Gig</h2>
        <Button variant="outline" onClick={onClose} className="p-2">
          <X size={16} />
        </Button>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <Input
            label="Gig Title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="What do you need help with?"
          />

          <Input
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Provide more details about the task..."
            multiline
            rows={4}
          />

          <Input
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Where should this be done?"
          />

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Skills Required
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
              {formData.skillsRequired.map((skill) => (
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

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Due Date"
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
            />

            <Input
              label="Payment ($)"
              type="number"
              value={formData.paymentAmount}
              onChange={(e) => setFormData(prev => ({ ...prev, paymentAmount: parseFloat(e.target.value) || 0 }))}
              placeholder="0 for community gigs"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button onClick={handleSubmit} className="flex-1">
              Post Gig
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default PostGig