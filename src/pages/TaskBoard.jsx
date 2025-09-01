import React, { useState } from 'react'
import { MapPin, DollarSign, Clock, User } from 'lucide-react'
import Card from '../components/Card'
import Tag from '../components/Tag'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

const TaskBoard = () => {
  const { tasks } = useApp()
  const [filter, setFilter] = useState('all')

  const filteredTasks = tasks.filter(task => {
    if (filter === 'paid') return task.paymentAmount > 0
    if (filter === 'unpaid') return task.paymentAmount === 0
    return true
  })

  const handleInterest = (taskId) => {
    alert('Interest expressed! The task poster will be notified.')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-text-primary mb-2">Local Task Board</h2>
        <p className="text-text-secondary">Discover gigs and opportunities in your area</p>
      </div>

      {/* Filters */}
      <div className="flex space-x-2">
        <Button
          variant={filter === 'all' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          All Tasks
        </Button>
        <Button
          variant={filter === 'paid' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setFilter('paid')}
        >
          Paid
        </Button>
        <Button
          variant={filter === 'unpaid' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setFilter('unpaid')}
        >
          Community
        </Button>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <Card key={task.taskId} className="p-4">
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary mb-1">{task.title}</h3>
                  <div className="flex items-center space-x-2 text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <Avatar src={task.posterAvatar} alt={task.posterName} size="sm" />
                      <span>{task.posterName}</span>
                    </div>
                    <span>•</span>
                    <span>{task.createdAt}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-sm">
                  <DollarSign size={14} className="text-accent" />
                  <span className="text-text-primary font-medium">
                    {task.paymentAmount > 0 ? `$${task.paymentAmount}` : 'Free'}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed">
                {task.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {task.skillsRequired.map((skill) => (
                  <Tag key={skill} variant="skill">{skill}</Tag>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-4 text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <MapPin size={12} />
                    <span>{task.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={12} />
                    <span>Due {task.dueDate}</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleInterest(task.taskId)}
                >
                  I'm Interested
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-8">
          <p className="text-text-secondary">No tasks found for the selected filter.</p>
        </div>
      )}
    </div>
  )
}

export default TaskBoard