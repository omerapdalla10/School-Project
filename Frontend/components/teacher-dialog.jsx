"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface Teacher {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  department: string
  joinDate: string
  status: "active" | "inactive"
  qualification: string
}

interface TeacherDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (teacher: Omit<Teacher, "id">) => void
  teacher: Teacher | null
}

export function TeacherDialog({ isOpen, onClose, onSave, teacher }: TeacherDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    department: "Science & Math",
    joinDate: new Date().toISOString().split("T")[0],
    status: "active" as "active" | "inactive",
    qualification: "",
  })

  useEffect(() => {
    if (teacher) {
      setFormData({
        name: teacher.name,
        email: teacher.email,
        phone: teacher.phone,
        subject: teacher.subject,
        department: teacher.department,
        joinDate: teacher.joinDate,
        status: teacher.status,
        qualification: teacher.qualification,
      })
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        department: "Science & Math",
        joinDate: new Date().toISOString().split("T")[0],
        status: "active",
        qualification: "",
      })
    }
  }, [teacher, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-6">{teacher ? "Edit Teacher" : "Add New Teacher"}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Full Name *</label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Dr. Sarah Williams"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Email *</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="sarah.williams@school.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Phone *</label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 234-567-9001"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Subject *</label>
              <Input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Mathematics"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Department *</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
                required
              >
                <option value="Science & Math">Science & Math</option>
                <option value="Languages">Languages</option>
                <option value="Social Studies">Social Studies</option>
                <option value="Arts">Arts</option>
                <option value="Physical Education">Physical Education</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Qualification *</label>
              <Input
                type="text"
                value={formData.qualification}
                onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                placeholder="PhD in Mathematics"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Join Date *</label>
              <Input
                type="date"
                value={formData.joinDate}
                onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Status *</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as "active" | "inactive" })}
                className="w-full px-3 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
                required
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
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
            <Button type="submit" className="flex-1 bg-[#10b981] hover:bg-[#059669] text-white">
              {teacher ? "Update Teacher" : "Add Teacher"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
