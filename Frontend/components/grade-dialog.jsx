"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface Grade {
  id: string
  studentName: string
  class: string
  subject: string
  assignment: string
  score: number
  maxScore: number
  date: string
}

interface GradeDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (grade: Omit<Grade, "id">) => void
  grade: Grade | null
}

export function GradeDialog({ isOpen, onClose, onSave, grade }: GradeDialogProps) {
  const [formData, setFormData] = useState({
    studentName: "",
    class: "",
    subject: "",
    assignment: "",
    score: 0,
    maxScore: 100,
    date: new Date().toISOString().split("T")[0],
  })

  useEffect(() => {
    if (grade) {
      setFormData({
        studentName: grade.studentName,
        class: grade.class,
        subject: grade.subject,
        assignment: grade.assignment,
        score: grade.score,
        maxScore: grade.maxScore,
        date: grade.date,
      })
    } else {
      setFormData({
        studentName: "",
        class: "",
        subject: "",
        assignment: "",
        score: 0,
        maxScore: 100,
        date: new Date().toISOString().split("T")[0],
      })
    }
  }, [grade, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-6">{grade ? "Edit Grade" : "Add New Grade"}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Student Name *</label>
              <Input
                type="text"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                placeholder="John Smith"
                required
              />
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
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Assignment *</label>
              <Input
                type="text"
                value={formData.assignment}
                onChange={(e) => setFormData({ ...formData, assignment: e.target.value })}
                placeholder="Midterm Exam"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Score *</label>
              <Input
                type="number"
                value={formData.score}
                onChange={(e) => setFormData({ ...formData, score: Number.parseInt(e.target.value) || 0 })}
                min="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Max Score *</label>
              <Input
                type="number"
                value={formData.maxScore}
                onChange={(e) => setFormData({ ...formData, maxScore: Number.parseInt(e.target.value) || 100 })}
                min="1"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Date *</label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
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
              {grade ? "Update Grade" : "Add Grade"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
