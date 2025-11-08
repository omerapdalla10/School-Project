"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface Class {
  id: string
  name: string
  grade: string
  subject: string
  teacher: string
  room: string
  schedule: string
  students: number
  maxStudents: number
}

interface ClassDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (classData: Omit<Class, "id">) => void
  classData: Class | null
}

export function ClassDialog({ isOpen, onClose, onSave, classData }: ClassDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    grade: "9",
    subject: "",
    teacher: "",
    room: "",
    schedule: "",
    students: 0,
    maxStudents: 30,
  })

  useEffect(() => {
    if (classData) {
      setFormData({
        name: classData.name,
        grade: classData.grade,
        subject: classData.subject,
        teacher: classData.teacher,
        room: classData.room,
        schedule: classData.schedule,
        students: classData.students,
        maxStudents: classData.maxStudents,
      })
    } else {
      setFormData({
        name: "",
        grade: "9",
        subject: "",
        teacher: "",
        room: "",
        schedule: "",
        students: 0,
        maxStudents: 30,
      })
    }
  }, [classData, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-6">{classData ? "Edit Class" : "Add New Class"}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Class Name *</label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Mathematics 101"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Grade *</label>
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
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Teacher *</label>
              <Input
                type="text"
                value={formData.teacher}
                onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                placeholder="Dr. Sarah Williams"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Room *</label>
              <Input
                type="text"
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                placeholder="Room 201"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Schedule *</label>
              <Input
                type="text"
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                placeholder="Mon, Wed, Fri - 9:00 AM"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Current Students *</label>
              <Input
                type="number"
                value={formData.students}
                onChange={(e) => setFormData({ ...formData, students: Number.parseInt(e.target.value) || 0 })}
                min="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Max Students *</label>
              <Input
                type="number"
                value={formData.maxStudents}
                onChange={(e) => setFormData({ ...formData, maxStudents: Number.parseInt(e.target.value) || 30 })}
                min="1"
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
            <Button type="submit" className="flex-1 bg-[#f59e0b] hover:bg-[#d97706] text-white">
              {classData ? "Update Class" : "Add Class"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
