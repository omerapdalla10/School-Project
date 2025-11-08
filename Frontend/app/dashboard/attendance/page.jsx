"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface AttendanceRecord {
  id: string
  studentName: string
  class: string
  date: string
  status: "present" | "absent" | "late" | "excused"
}

const mockAttendance: AttendanceRecord[] = [
  { id: "1", studentName: "John Smith", class: "10A", date: "2025-01-15", status: "present" },
  { id: "2", studentName: "Emma Johnson", class: "10B", date: "2025-01-15", status: "present" },
  { id: "3", studentName: "Michael Brown", class: "11A", date: "2025-01-15", status: "late" },
  { id: "4", studentName: "Sophia Davis", class: "9A", date: "2025-01-15", status: "absent" },
  { id: "5", studentName: "John Smith", class: "10A", date: "2025-01-14", status: "present" },
  { id: "6", studentName: "Emma Johnson", class: "10B", date: "2025-01-14", status: "excused" },
]

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [filterClass, setFilterClass] = useState("all")

  const filteredAttendance = attendance.filter((record) => {
    const matchesDate = record.date === selectedDate
    const matchesClass = filterClass === "all" || record.class === filterClass
    return matchesDate && matchesClass
  })

  const updateStatus = (id: string, status: "present" | "absent" | "late" | "excused") => {
    setAttendance(attendance.map((record) => (record.id === id ? { ...record, status } : record)))
  }

  const stats = {
    present: filteredAttendance.filter((r) => r.status === "present").length,
    absent: filteredAttendance.filter((r) => r.status === "absent").length,
    late: filteredAttendance.filter((r) => r.status === "late").length,
    excused: filteredAttendance.filter((r) => r.status === "excused").length,
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-[#10b981] text-white"
      case "absent":
        return "bg-[#ef4444] text-white"
      case "late":
        return "bg-[#f59e0b] text-white"
      case "excused":
        return "bg-[#8b5cf6] text-white"
      default:
        return "bg-[#e2e8f0] text-[#0f172a]"
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Attendance Tracking</h1>
        <p className="text-[#475569]">Monitor and manage student attendance records</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 border border-[#e2e8f0]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#475569] mb-1">Present</p>
              <p className="text-2xl font-bold text-[#10b981]">{stats.present}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#10b981]/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-[#e2e8f0]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#475569] mb-1">Absent</p>
              <p className="text-2xl font-bold text-[#ef4444]">{stats.absent}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#ef4444]/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#ef4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-[#e2e8f0]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#475569] mb-1">Late</p>
              <p className="text-2xl font-bold text-[#f59e0b]">{stats.late}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#f59e0b]/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#f59e0b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-[#e2e8f0]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#475569] mb-1">Excused</p>
              <p className="text-2xl font-bold text-[#8b5cf6]">{stats.excused}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#8b5cf6]/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 border border-[#e2e8f0] mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-[#0f172a] mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-[#0f172a] mb-2">Filter by Class</label>
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="w-full px-4 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
            >
              <option value="all">All Classes</option>
              <option value="9A">9A</option>
              <option value="10A">10A</option>
              <option value="10B">10B</option>
              <option value="11A">11A</option>
            </select>
          </div>
        </div>
      </Card>

      <Card className="border border-[#e2e8f0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f8fafc]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Student Name</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Class</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Date</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#0f172a]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {filteredAttendance.map((record) => (
                <tr key={record.id} className="hover:bg-[#f8fafc]">
                  <td className="px-6 py-4 text-sm text-[#0f172a]">{record.studentName}</td>
                  <td className="px-6 py-4 text-sm text-[#475569]">{record.class}</td>
                  <td className="px-6 py-4 text-sm text-[#475569]">{new Date(record.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button
                        onClick={() => updateStatus(record.id, "present")}
                        size="sm"
                        className="bg-[#10b981] hover:bg-[#059669] text-white h-8 px-3 text-xs"
                      >
                        Present
                      </Button>
                      <Button
                        onClick={() => updateStatus(record.id, "absent")}
                        size="sm"
                        className="bg-[#ef4444] hover:bg-[#dc2626] text-white h-8 px-3 text-xs"
                      >
                        Absent
                      </Button>
                      <Button
                        onClick={() => updateStatus(record.id, "late")}
                        size="sm"
                        className="bg-[#f59e0b] hover:bg-[#d97706] text-white h-8 px-3 text-xs"
                      >
                        Late
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {filteredAttendance.length === 0 && (
        <Card className="p-12 border border-[#e2e8f0] text-center mt-6">
          <p className="text-[#475569]">No attendance records found for the selected date and class.</p>
        </Card>
      )}
    </div>
  )
}
