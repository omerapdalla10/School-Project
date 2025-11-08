"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GradeDialog } from "@/components/grade-dialog"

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

const mockGrades: Grade[] = [
  {
    id: "1",
    studentName: "John Smith",
    class: "10A",
    subject: "Mathematics",
    assignment: "Midterm Exam",
    score: 85,
    maxScore: 100,
    date: "2025-01-10",
  },
  {
    id: "2",
    studentName: "Emma Johnson",
    class: "10B",
    subject: "Physics",
    assignment: "Lab Report",
    score: 92,
    maxScore: 100,
    date: "2025-01-12",
  },
  {
    id: "3",
    studentName: "Michael Brown",
    class: "11A",
    subject: "English",
    assignment: "Essay",
    score: 78,
    maxScore: 100,
    date: "2025-01-08",
  },
  {
    id: "4",
    studentName: "Sophia Davis",
    class: "9A",
    subject: "History",
    assignment: "Quiz",
    score: 95,
    maxScore: 100,
    date: "2025-01-14",
  },
]

export default function GradesPage() {
  const [grades, setGrades] = useState<Grade[]>(mockGrades)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterSubject, setFilterSubject] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingGrade, setEditingGrade] = useState<Grade | null>(null)

  const filteredGrades = grades.filter((grade) => {
    const matchesSearch =
      grade.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      grade.assignment.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSubject = filterSubject === "all" || grade.subject === filterSubject
    return matchesSearch && matchesSubject
  })

  const handleAddGrade = (gradeData: Omit<Grade, "id">) => {
    const newGrade = {
      ...gradeData,
      id: Date.now().toString(),
    }
    setGrades([...grades, newGrade])
    setIsDialogOpen(false)
  }

  const handleEditGrade = (gradeData: Omit<Grade, "id">) => {
    if (editingGrade) {
      setGrades(grades.map((g) => (g.id === editingGrade.id ? { ...gradeData, id: editingGrade.id } : g)))
      setEditingGrade(null)
      setIsDialogOpen(false)
    }
  }

  const handleDeleteGrade = (id: string) => {
    if (confirm("Are you sure you want to delete this grade?")) {
      setGrades(grades.filter((g) => g.id !== id))
    }
  }

  const openEditDialog = (grade: Grade) => {
    setEditingGrade(grade)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingGrade(null)
    setIsDialogOpen(true)
  }

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return "text-[#10b981]"
    if (percentage >= 80) return "text-[#2563eb]"
    if (percentage >= 70) return "text-[#f59e0b]"
    return "text-[#ef4444]"
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Grades Management</h1>
        <p className="text-[#475569]">Track and manage student grades and assessments</p>
      </div>

      <Card className="p-6 border border-[#e2e8f0] mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
            <Input
              placeholder="Search by student name or assignment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="px-4 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
            >
              <option value="all">All Subjects</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="English">English</option>
              <option value="History">History</option>
            </select>
          </div>
          <Button onClick={openAddDialog} className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white whitespace-nowrap">
            + Add Grade
          </Button>
        </div>
      </Card>

      <Card className="border border-[#e2e8f0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f8fafc]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Student</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Class</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Subject</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Assignment</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Score</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Percentage</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Date</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {filteredGrades.map((grade) => {
                const percentage = (grade.score / grade.maxScore) * 100
                return (
                  <tr key={grade.id} className="hover:bg-[#f8fafc]">
                    <td className="px-6 py-4 text-sm font-medium text-[#0f172a]">{grade.studentName}</td>
                    <td className="px-6 py-4 text-sm text-[#475569]">{grade.class}</td>
                    <td className="px-6 py-4 text-sm text-[#475569]">{grade.subject}</td>
                    <td className="px-6 py-4 text-sm text-[#475569]">{grade.assignment}</td>
                    <td className="px-6 py-4 text-sm text-[#475569]">
                      {grade.score}/{grade.maxScore}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-bold ${getGradeColor(percentage)}`}>{percentage.toFixed(1)}%</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#475569]">{new Date(grade.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button
                          onClick={() => openEditDialog(grade)}
                          size="sm"
                          variant="outline"
                          className="border-[#e2e8f0] hover:bg-[#f8fafc] bg-transparent h-8 px-3 text-xs"
                        >
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDeleteGrade(grade.id)}
                          size="sm"
                          variant="outline"
                          className="border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444]/10 bg-transparent h-8 px-3 text-xs"
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {filteredGrades.length === 0 && (
        <Card className="p-12 border border-[#e2e8f0] text-center mt-6">
          <p className="text-[#475569]">No grades found matching your criteria.</p>
        </Card>
      )}

      <GradeDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          setEditingGrade(null)
        }}
        onSave={editingGrade ? handleEditGrade : handleAddGrade}
        grade={editingGrade}
      />
    </div>
  )
}
