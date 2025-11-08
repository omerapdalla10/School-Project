"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface Announcement {
  id: string
  title: string
  content: string
  author: string
  date: string
  priority: "low" | "medium" | "high"
  category: string
}

interface AnnouncementDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (announcement: Omit<Announcement, "id">) => void
  announcement: Announcement | null
}

export function AnnouncementDialog({ isOpen, onClose, onSave, announcement }: AnnouncementDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
    date: new Date().toISOString().split("T")[0],
    priority: "medium" as "low" | "medium" | "high",
    category: "",
  })

  useEffect(() => {
    if (announcement) {
      setFormData({
        title: announcement.title,
        content: announcement.content,
        author: announcement.author,
        date: announcement.date,
        priority: announcement.priority,
        category: announcement.category,
      })
    } else {
      setFormData({
        title: "",
        content: "",
        author: "",
        date: new Date().toISOString().split("T")[0],
        priority: "medium",
        category: "",
      })
    }
  }, [announcement, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-6">
          {announcement ? "Edit Announcement" : "Create New Announcement"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#0f172a] mb-2">Title *</label>
            <Input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Winter Break Schedule"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0f172a] mb-2">Content *</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Enter announcement details..."
              rows={5}
              className="w-full px-3 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Author *</label>
              <Input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                placeholder="Principal Johnson"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Date *</label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Priority *</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as "low" | "medium" | "high" })}
                className="w-full px-3 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
                required
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Category *</label>
              <Input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="Schedule, Events, Academic..."
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 border-[#e2e8f0] hover:bg-[#f8fafc] bg-transparent"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white">
              {announcement ? "Update Announcement" : "Create Announcement"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}




