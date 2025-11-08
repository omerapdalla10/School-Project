"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StudentDialog } from "@/components/student-dialog"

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

const mockStudents: Student[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@school.com",
    grade: "10",
    class: "10A",
    phone: "+1 234-567-8901",
    enrollmentDate: "2024-09-01",
    status: "active",
  },
  {
    id: "2",
    name: "Emma Johnson",
    email: "emma.johnson@school.com",
    grade: "10",
    class: "10B",
    phone: "+1 234-567-8902",
    enrollmentDate: "2024-09-01",
    status: "active",
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "michael.brown@school.com",
    grade: "11",
    class: "11A",
    phone: "+1 234-567-8903",
    enrollmentDate: "2023-09-01",
    status: "active",
  },
  {
    id: "4",
    name: "Sophia Davis",
    email: "sophia.davis@school.com",
    grade: "9",
    class: "9A",
    phone: "+1 234-567-8904",
    enrollmentDate: "2024-09-01",
    status: "active",
  },
]

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(mockStudents)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterGrade, setFilterGrade] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<Student | null>(null)

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = filterGrade === "all" || student.grade === filterGrade
    return matchesSearch && matchesGrade
  })

  const handleAddStudent = (studentData: Omit<Student, "id">) => {
    const newStudent = {
      ...studentData,
      id: Date.now().toString(),
    }
    setStudents([...students, newStudent])
    setIsDialogOpen(false)
  }

  const handleEditStudent = (studentData: Omit<Student, "id">) => {
    if (editingStudent) {
      setStudents(students.map((s) => (s.id === editingStudent.id ? { ...studentData, id: editingStudent.id } : s)))
      setEditingStudent(null)
      setIsDialogOpen(false)
    }
  }

  const handleDeleteStudent = (id: string) => {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id))
    }
  }

  const openEditDialog = (student: Student) => {
    setEditingStudent(student)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingStudent(null)
    setIsDialogOpen(true)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Students Management</h1>
        <p className="text-[#475569]">Manage student records, enrollment, and information</p>
      </div>

      <Card className="p-6 border border-[#e2e8f0] mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
            <Input
              placeholder="Search students by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              className="px-4 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
            >
              <option value="all">All Grades</option>
              <option value="9">Grade 9</option>
              <option value="10">Grade 10</option>
              <option value="11">Grade 11</option>
              <option value="12">Grade 12</option>
            </select>
          </div>
          <Button onClick={openAddDialog} className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white whitespace-nowrap">
            + Add Student
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="p-6 border border-[#e2e8f0] hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2563eb] flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {student.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#0f172a] mb-1">{student.name}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#475569]">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Email:</span>
                      <span>{student.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Phone:</span>
                      <span>{student.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Grade:</span>
                      <span>{student.grade}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Class:</span>
                      <span>{student.class}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Enrolled:</span>
                      <span>{new Date(student.enrollmentDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Status:</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          student.status === "active"
                            ? "bg-[#10b981]/10 text-[#10b981]"
                            : "bg-[#ef4444]/10 text-[#ef4444]"
                        }`}
                      >
                        {student.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 md:flex-col lg:flex-row">
                <Button
                  onClick={() => openEditDialog(student)}
                  variant="outline"
                  className="flex-1 md:flex-none border-[#e2e8f0] hover:bg-[#f8fafc] bg-transparent"
                >
                  Edit
                </Button>
                <Button
                  onClick={() => handleDeleteStudent(student.id)}
                  variant="outline"
                  className="flex-1 md:flex-none border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444]/10 bg-transparent"
                >
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <Card className="p-12 border border-[#e2e8f0] text-center">
          <p className="text-[#475569]">No students found matching your criteria.</p>
        </Card>
      )}

      <StudentDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          setEditingStudent(null)
        }}
        onSave={editingStudent ? handleEditStudent : handleAddStudent}
        student={editingStudent}
      />
    </div>
  )
}




