"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TeacherDialog } from "@/components/teacher-dialog"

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

const mockTeachers: Teacher[] = [
  {
    id: "1",
    name: "Dr. Sarah Williams",
    email: "sarah.williams@school.com",
    phone: "+1 234-567-9001",
    subject: "Mathematics",
    department: "Science & Math",
    joinDate: "2020-08-15",
    status: "active",
    qualification: "PhD in Mathematics",
  },
  {
    id: "2",
    name: "Prof. James Anderson",
    email: "james.anderson@school.com",
    phone: "+1 234-567-9002",
    subject: "Physics",
    department: "Science & Math",
    joinDate: "2019-09-01",
    status: "active",
    qualification: "MSc in Physics",
  },
  {
    id: "3",
    name: "Ms. Emily Chen",
    email: "emily.chen@school.com",
    phone: "+1 234-567-9003",
    subject: "English Literature",
    department: "Languages",
    joinDate: "2021-01-10",
    status: "active",
    qualification: "MA in English",
  },
  {
    id: "4",
    name: "Mr. Robert Taylor",
    email: "robert.taylor@school.com",
    phone: "+1 234-567-9004",
    subject: "History",
    department: "Social Studies",
    joinDate: "2018-07-20",
    status: "active",
    qualification: "MA in History",
  },
]

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null)

  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.subject.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDepartment = filterDepartment === "all" || teacher.department === filterDepartment
    return matchesSearch && matchesDepartment
  })

  const handleAddTeacher = (teacherData: Omit<Teacher, "id">) => {
    const newTeacher = {
      ...teacherData,
      id: Date.now().toString(),
    }
    setTeachers([...teachers, newTeacher])
    setIsDialogOpen(false)
  }

  const handleEditTeacher = (teacherData: Omit<Teacher, "id">) => {
    if (editingTeacher) {
      setTeachers(teachers.map((t) => (t.id === editingTeacher.id ? { ...teacherData, id: editingTeacher.id } : t)))
      setEditingTeacher(null)
      setIsDialogOpen(false)
    }
  }

  const handleDeleteTeacher = (id: string) => {
    if (confirm("Are you sure you want to delete this teacher?")) {
      setTeachers(teachers.filter((t) => t.id !== id))
    }
  }

  const openEditDialog = (teacher: Teacher) => {
    setEditingTeacher(teacher)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingTeacher(null)
    setIsDialogOpen(true)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Teachers Management</h1>
        <p className="text-[#475569]">Manage teacher records, assignments, and information</p>
      </div>

      <Card className="p-6 border border-[#e2e8f0] mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
            <Input
              placeholder="Search teachers by name, email, or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
            >
              <option value="all">All Departments</option>
              <option value="Science & Math">Science & Math</option>
              <option value="Languages">Languages</option>
              <option value="Social Studies">Social Studies</option>
              <option value="Arts">Arts</option>
              <option value="Physical Education">Physical Education</option>
            </select>
          </div>
          <Button onClick={openAddDialog} className="bg-[#10b981] hover:bg-[#059669] text-white whitespace-nowrap">
            + Add Teacher
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredTeachers.map((teacher) => (
          <Card key={teacher.id} className="p-6 border border-[#e2e8f0] hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#10b981] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {teacher.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#0f172a] mb-1">{teacher.name}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#475569]">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Email:</span>
                      <span>{teacher.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Phone:</span>
                      <span>{teacher.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Subject:</span>
                      <span>{teacher.subject}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Department:</span>
                      <span>{teacher.department}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Qualification:</span>
                      <span>{teacher.qualification}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Joined:</span>
                      <span>{new Date(teacher.joinDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Status:</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          teacher.status === "active"
                            ? "bg-[#10b981]/10 text-[#10b981]"
                            : "bg-[#ef4444]/10 text-[#ef4444]"
                        }`}
                      >
                        {teacher.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 md:flex-col lg:flex-row">
                <Button
                  onClick={() => openEditDialog(teacher)}
                  variant="outline"
                  className="flex-1 md:flex-none border-[#e2e8f0] hover:bg-[#f8fafc] bg-transparent"
                >
                  Edit
                </Button>
                <Button
                  onClick={() => handleDeleteTeacher(teacher.id)}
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

      {filteredTeachers.length === 0 && (
        <Card className="p-12 border border-[#e2e8f0] text-center">
          <p className="text-[#475569]">No teachers found matching your criteria.</p>
        </Card>
      )}

      <TeacherDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          setEditingTeacher(null)
        }}
        onSave={editingTeacher ? handleEditTeacher : handleAddTeacher}
        teacher={editingTeacher}
      />
    </div>
  )
}
