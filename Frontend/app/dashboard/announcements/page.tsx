"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AnnouncementDialog } from "@/components/announcement-dialog"

interface Announcement {
  id: string
  title: string
  content: string
  author: string
  date: string
  priority: "low" | "medium" | "high"
  category: string
}

const mockAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "Winter Break Schedule",
    content: "School will be closed from December 20th to January 5th for winter break. Classes resume on January 6th.",
    author: "Principal Johnson",
    date: "2025-01-10",
    priority: "high",
    category: "Schedule",
  },
  {
    id: "2",
    title: "Parent-Teacher Conference",
    content:
      "Parent-teacher conferences will be held on January 25th from 3 PM to 7 PM. Please schedule your appointments.",
    author: "Admin Office",
    date: "2025-01-12",
    priority: "medium",
    category: "Events",
  },
  {
    id: "3",
    title: "New Library Hours",
    content: "The library will now be open until 6 PM on weekdays. Weekend hours remain unchanged.",
    author: "Librarian",
    date: "2025-01-14",
    priority: "low",
    category: "Facilities",
  },
  {
    id: "4",
    title: "Science Fair Registration",
    content:
      "Registration for the annual science fair is now open. Deadline is February 1st. Contact the science department for details.",
    author: "Science Department",
    date: "2025-01-15",
    priority: "medium",
    category: "Academic",
  },
]

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterPriority, setFilterPriority] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null)

  const filteredAnnouncements = announcements.filter((announcement) => {
    const matchesSearch =
      announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPriority = filterPriority === "all" || announcement.priority === filterPriority
    return matchesSearch && matchesPriority
  })

  const handleAddAnnouncement = (announcementData: Omit<Announcement, "id">) => {
    const newAnnouncement = {
      ...announcementData,
      id: Date.now().toString(),
    }
    setAnnouncements([newAnnouncement, ...announcements])
    setIsDialogOpen(false)
  }

  const handleEditAnnouncement = (announcementData: Omit<Announcement, "id">) => {
    if (editingAnnouncement) {
      setAnnouncements(
        announcements.map((a) =>
          a.id === editingAnnouncement.id ? { ...announcementData, id: editingAnnouncement.id } : a,
        ),
      )
      setEditingAnnouncement(null)
      setIsDialogOpen(false)
    }
  }

  const handleDeleteAnnouncement = (id: string) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      setAnnouncements(announcements.filter((a) => a.id !== id))
    }
  }

  const openEditDialog = (announcement: Announcement) => {
    setEditingAnnouncement(announcement)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingAnnouncement(null)
    setIsDialogOpen(true)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-[#ef4444] text-white"
      case "medium":
        return "bg-[#f59e0b] text-white"
      case "low":
        return "bg-[#10b981] text-white"
      default:
        return "bg-[#e2e8f0] text-[#0f172a]"
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Announcements</h1>
        <p className="text-[#475569]">Share important updates and news with the school community</p>
      </div>

      <Card className="p-6 border border-[#e2e8f0] mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
            <Input
              placeholder="Search announcements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-2 border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white text-[#0f172a]"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>
          <Button onClick={openAddDialog} className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white whitespace-nowrap">
            + New Announcement
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <Card key={announcement.id} className="p-6 border border-[#e2e8f0] hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-[#0f172a]">{announcement.title}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(announcement.priority)}`}
                  >
                    {announcement.priority.toUpperCase()}
                  </span>
                </div>
                <p className="text-[#475569] mb-3 leading-relaxed">{announcement.content}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-[#475569]">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <span>{announcement.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>{new Date(announcement.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                      />
                    </svg>
                    <span>{announcement.category}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 md:flex-col lg:flex-row">
                <Button
                  onClick={() => openEditDialog(announcement)}
                  variant="outline"
                  className="flex-1 md:flex-none border-[#e2e8f0] hover:bg-[#f8fafc] bg-transparent"
                >
                  Edit
                </Button>
                <Button
                  onClick={() => handleDeleteAnnouncement(announcement.id)}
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

      {filteredAnnouncements.length === 0 && (
        <Card className="p-12 border border-[#e2e8f0] text-center">
          <p className="text-[#475569]">No announcements found matching your criteria.</p>
        </Card>
      )}

      <AnnouncementDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          setEditingAnnouncement(null)
        }}
        onSave={editingAnnouncement ? handleEditAnnouncement : handleAddAnnouncement}
        announcement={editingAnnouncement}
      />
    </div>
  )
}




