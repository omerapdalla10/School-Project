"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ReportsPage() {
  const reports = [
    {
      title: "Student Attendance Report",
      description: "Comprehensive attendance statistics for all students",
      icon: "📊",
      color: "bg-[#2563eb]",
    },
    {
      title: "Grade Distribution Report",
      description: "Analysis of grade distribution across all classes",
      icon: "📈",
      color: "bg-[#10b981]",
    },
    {
      title: "Teacher Performance Report",
      description: "Overview of teacher activities and class performance",
      icon: "👨‍🏫",
      color: "bg-[#f59e0b]",
    },
    {
      title: "Class Enrollment Report",
      description: "Current enrollment status and capacity analysis",
      icon: "📚",
      color: "bg-[#8b5cf6]",
    },
  ]

  const handleGenerateReport = (reportTitle) => {
    alert(`Generating ${reportTitle}... This feature would connect to your data source in production.`)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Reports & Analytics</h1>
        <p className="text-[#475569]">Generate comprehensive reports and analyze school data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {reports.map((report, index) => (
          <Card key={index} className="p-6 border border-[#e2e8f0] hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div
                className={`w-16 h-16 rounded-xl ${report.color} flex items-center justify-center text-3xl flex-shrink-0`}
              >
                {report.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#0f172a] mb-2">{report.title}</h3>
                <p className="text-sm text-[#475569] mb-4">{report.description}</p>
                <Button
                  onClick={() => handleGenerateReport(report.title)}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white"
                >
                  Generate Report
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 border border-[#e2e8f0]">
        <h2 className="text-xl font-bold text-[#0f172a] mb-4">Quick Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-[#f8fafc] rounded-lg">
            <p className="text-sm text-[#475569] mb-1">Average Attendance Rate</p>
            <p className="text-3xl font-bold text-[#10b981]">94.2%</p>
            <p className="text-xs text-[#475569] mt-1">+2.3% from last month</p>
          </div>
          <div className="p-4 bg-[#f8fafc] rounded-lg">
            <p className="text-sm text-[#475569] mb-1">Average Grade</p>
            <p className="text-3xl font-bold text-[#2563eb]">85.7</p>
            <p className="text-xs text-[#475569] mt-1">+1.5 from last semester</p>
          </div>
          <div className="p-4 bg-[#f8fafc] rounded-lg">
            <p className="text-sm text-[#475569] mb-1">Class Capacity</p>
            <p className="text-3xl font-bold text-[#f59e0b]">87%</p>
            <p className="text-xs text-[#475569] mt-1">13% available capacity</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
