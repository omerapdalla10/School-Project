"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ClassDialog } from "@/components/class-dialog"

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

const mockClasses: Class[] = [
  {
    id: "1",
    name: "Mathematics 101",
    grade: "10",
    subject: "Mathematics",
    teacher: "Dr. Sarah Williams",
    room: "Room 201",
    schedule: "Mon, Wed, Fri - 9:00 AM",
    students: 28,
    maxStudents: 30,
  },
  {
    id: "2",
    name: "Physics Advanced",
    grade: "11",
    subject: "Physics",
    teacher: "Prof. James Anderson",
    room: "Lab 101",
    schedule: "Tue, Thu - 10:30 AM",
    students: 25,
    maxStudents: 30,
  },
  {
    id: "3",
    name: "English Literature",
    grade: "10",
    subject: "English",
    teacher: "Ms. Emily Chen",
    room: "Room 105",
    schedule: "Mon, Wed, Fri - 11:00 AM",
    students: 30,
    maxStudents: 30,
  },
  {
    id: "4",
    name: "World History",
    grade: "9",
    subject: "History",
    teacher: "Mr. Robert Taylor",
    room: "Room 302",
    schedule: "Tue, Thu - 2:00 PM",
    students: 27,
    maxStudents: 30,
  },
]

export default function ClassesPage() {
  const [classes, setClasses] = useState<Class[]>(mockClasses)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterGrade, setFilterGrade] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<Class | null>(null)

  const filteredClasses = classes.filter((cls) => {
    const matchesSearch =
      cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.teacher.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = filterGrade === "all" || cls.grade === filterGrade
    return matchesSearch && matchesGrade
  })

  const handleAddClass = (classData: Omit<Class, "id">) => {
    const newClass = {
      ...classData,
      id: Date.now().toString(),
    }
    setClasses([...classes, newClass])
    setIsDialogOpen(false)
  }

  const handleEditClass = (classData: Omit<Class, "id">) => {
    if (editingClass) {
      setClasses(classes.map((c) => (c.id === editingClass.id ? { ...classData, id: editingClass.id } : c)))
      setEditingClass(null)
      setIsDialogOpen(false)
    }
  }

  const handleDeleteClass = (id: string) => {
    if (confirm("Are you sure you want to delete this class?")) {
      setClasses(classes.filter((c) => c.id !== id))
    }
  }

  const openEditDialog = (cls: Class) => {
    setEditingClass(cls)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingClass(null)
    setIsDialogOpen(true)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Classes & Timetables</h1>
        <p className="text-[#475569]">Manage class schedules, assignments, and capacity</p>
      </div>

      <Card className="p-6 border border-[#e2e8f0] mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
            <Input
              placeholder="Search classes by name, subject, or teacher..."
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
          <Button onClick={openAddDialog} className="bg-[#f59e0b] hover:bg-[#d97706] text-white whitespace-nowrap">
            + Add Class
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredClasses.map((cls) => (
          <Card key={cls.id} className="p-6 border border-[#e2e8f0] hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#0f172a] mb-2">{cls.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-[#f59e0b]/10 text-[#f59e0b] rounded-full text-sm font-medium">
                    Grade {cls.grade}
                  </span>
                  <span className="px-3 py-1 bg-[#2563eb]/10 text-[#2563eb] rounded-full text-sm font-medium">
                    {cls.subject}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span className="font-medium">Teacher:</span>
                <span>{cls.teacher}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                <span className="font-medium">Room:</span>
                <span>{cls.room}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-medium">Schedule:</span>
                <span>{cls.schedule}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="font-medium">Students:</span>
                <span>
                  {cls.students}/{cls.maxStudents}
                </span>
                <div className="flex-1 ml-2">
                  <div className="w-full bg-[#e2e8f0] rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        cls.students >= cls.maxStudents ? "bg-[#ef4444]" : "bg-[#10b981]"
                      }`}
                      style={{ width: `${(cls.students / cls.maxStudents) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-[#e2e8f0]">
              <Button
                onClick={() => openEditDialog(cls)}
                variant="outline"
                className="flex-1 border-[#e2e8f0] hover:bg-[#f8fafc] bg-transparent"
              >
                Edit
              </Button>
              <Button
                onClick={() => handleDeleteClass(cls.id)}
                variant="outline"
                className="flex-1 border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444]/10 bg-transparent"
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredClasses.length === 0 && (
        <Card className="p-12 border border-[#e2e8f0] text-center">
          <p className="text-[#475569]">No classes found matching your criteria.</p>
        </Card>
      )}

      <ClassDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          setEditingClass(null)
        }}
        onSave={editingClass ? handleEditClass : handleAddClass}
        classData={editingClass}
      />
    </div>
  )
}
