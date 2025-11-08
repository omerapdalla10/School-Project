"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const stats = [
    { label: "Total Students", value: "1,250", icon: "👨‍🎓", color: "bg-blue-500" },
    { label: "Total Teachers", value: "85", icon: "👨‍🏫", color: "bg-green-500" },
    { label: "Active Classes", value: "42", icon: "📚", color: "bg-purple-500" },
    { label: "Attendance Rate", value: "94%", icon: "✅", color: "bg-teal-500" },
    { label: "Pending Fees", value: "$15,000", icon: "💰", color: "bg-orange-500" },
    { label: "Upcoming Events", value: "8", icon: "📅", color: "bg-pink-500" },
  ]

  const recentActivities = [
    { title: "New student enrolled", time: "2 hours ago", type: "success" },
    { title: "Grade 10 exam results published", time: "5 hours ago", type: "info" },
    { title: "Parent-teacher meeting scheduled", time: "1 day ago", type: "warning" },
    { title: "Library books returned", time: "2 days ago", type: "success" },
  ]

  const upcomingEvents = [
    { title: "Science Fair", date: "Nov 15, 2025", color: "bg-purple-500" },
    { title: "Sports Day", date: "Nov 20, 2025", color: "bg-blue-500" },
    { title: "Annual Function", date: "Dec 5, 2025", color: "bg-green-500" },
  ]

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-foreground">Welcome back, {user?.name || "Admin"}!</h1>
        <p className="text-muted-foreground text-lg">Here's what's happening in your school today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Recent Activities</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === "success"
                      ? "bg-green-500"
                      : activity.type === "info"
                        ? "bg-blue-500"
                        : "bg-yellow-500"
                  }`}
                />
                <div className="flex-1">
                  <p className="font-medium">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition-colors">
                <div className={`w-3 h-3 rounded-full ${event.color}`} />
                <div className="flex-1">
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-sm text-muted-foreground">{event.date}</p>
                </div>
                <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Add Student", icon: "➕👨‍🎓", color: "bg-blue-500" },
            { label: "Mark Attendance", icon: "✅", color: "bg-green-500" },
            { label: "Create Announcement", icon: "📢", color: "bg-purple-500" },
            { label: "Generate Report", icon: "📊", color: "bg-orange-500" },
          ].map((action, index) => (
            <Button key={index} className={`h-auto p-4 flex-col gap-2 ${action.color} hover:opacity-90`}>
              <div className="text-2xl">{action.icon}</div>
              <div className="text-sm font-semibold">{action.label}</div>
            </Button>
          ))}
        </div>
      </Card>
    </div>
  )
}
