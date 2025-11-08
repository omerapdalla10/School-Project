"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface Student {
  id: string
  name: string
  email: string
  grade: string
  class: string
  phone: string
  enrollmentDate: string
  status: "active" | "inactive"
}

interface StudentDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (student: Omit<Student, "id">) => void
  student: Student | null
}

export function StudentDialog({ isOpen, onClose, onSave, student }: StudentDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    grade: "9",
    class: "",
    phone: "",
    enrollmentDate: new Date().toISOString().split("T")[0],
    status: "active" as "active" | "inactive",
  })

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name,
        email: student.email,
        grade: student.grade,
        class: student.class,
        phone: student.phone,
        enrollmentDate: student.enrollmentDate,
        status: student.status,
      })
    } else {
      setFormData({
        name: "",
        email: "",
        grade: "9",
        class: "",
        phone: "",
        enrollmentDate: new Date().toISOString().split("T")[0],
        status: "active",
      })
    }
  }, [student, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-6">{student ? "Edit Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Full Name *</nlabel>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Smith"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Email *</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john.smith@school.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Phone *</label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 234-567-8901"
                required
              />
            </div>

            <div>
              <label className="block text sm font-medium text-[#0f172a] mb-2">Grade *</label>
              <select
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                className="w-full px-3 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
                required
              >
                <option value="9">Grade 9</option>
                <option value="10">Grade 10</option>
                <option value="11">Grade 11</option>
                <option value="12">Grade 12</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Class *</label>
              <Input
                type="text"
                value={formData.class}
                onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                placeholder="10A"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Enrollment Date *</label>
              <Input
                type="date"
                value={formData.enrollmentDate}
                onChange={(e) => setFormData({ ...formData, enrollmentDate: e.target.value })}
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
            <Button type="submit" className="flex-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white">
              {student ? "Update Student" : "Add Student"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}




