import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  UserX,
  Plus,
  Edit,
  Trash2,
  CalendarX
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Doctor {
  id: string
  name: string
  specialization: string
}

interface DoctorLeave {
  id: string
  doctorId: string
  doctorName: string
  leaveType: string
  startDate: string
  endDate: string
  reason: string
  status: "approved" | "pending" | "rejected"
  createdAt: string
}

const mockDoctors: Doctor[] = [
  { id: "1", name: "Dr. Sarah Johnson", specialization: "Cardiologist" },
  { id: "2", name: "Dr. Michael Chen", specialization: "Pediatrician" },
  { id: "3", name: "Dr. Emily Davis", specialization: "Dermatologist" },
  { id: "4", name: "Dr. Robert Wilson", specialization: "Orthopedic" }
]

const mockLeaves: DoctorLeave[] = [
  {
    id: "1",
    doctorId: "1",
    doctorName: "Dr. Sarah Johnson",
    leaveType: "Vacation",
    startDate: "2024-02-15",
    endDate: "2024-02-20",
    reason: "Family vacation",
    status: "approved",
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    doctorId: "2",
    doctorName: "Dr. Michael Chen",
    leaveType: "Sick Leave",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    reason: "Medical procedure",
    status: "approved",
    createdAt: "2024-01-20"
  }
]

const leaveTypes = [
  "Sick Leave",
  "Vacation",
  "Personal Leave",
  "Medical Leave",
  "Emergency Leave",
  "Conference/Training"
]

export function DoctorLeaveManager() {
  const { toast } = useToast()
  const [leaves, setLeaves] = useState<DoctorLeave[]>(mockLeaves)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingLeave, setEditingLeave] = useState<DoctorLeave | null>(null)
  const [formData, setFormData] = useState({
    doctorId: "",
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.doctorId || !formData.leaveType || !formData.startDate || !formData.endDate) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      toast({
        title: "Error",
        description: "End date must be after start date",
        variant: "destructive",
      })
      return
    }

    const selectedDoctor = mockDoctors.find(doc => doc.id === formData.doctorId)

    if (editingLeave) {
      // Update existing leave
      setLeaves(leaves.map(leave => 
        leave.id === editingLeave.id 
          ? { 
              ...leave, 
              doctorId: formData.doctorId,
              doctorName: selectedDoctor?.name || "",
              leaveType: formData.leaveType,
              startDate: formData.startDate,
              endDate: formData.endDate,
              reason: formData.reason
            }
          : leave
      ))
      toast({
        title: "Success",
        description: "Doctor leave updated successfully",
      })
    } else {
      // Create new leave
      const newLeave: DoctorLeave = {
        id: Date.now().toString(),
        doctorId: formData.doctorId,
        doctorName: selectedDoctor?.name || "",
        leaveType: formData.leaveType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason,
        status: "pending",
        createdAt: new Date().toISOString().split('T')[0]
      }
      setLeaves([...leaves, newLeave])
      toast({
        title: "Success",
        description: "Doctor leave request created successfully",
      })
    }

    // Reset form
    setFormData({ doctorId: "", leaveType: "", startDate: "", endDate: "", reason: "" })
    setEditingLeave(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (leave: DoctorLeave) => {
    setEditingLeave(leave)
    setFormData({
      doctorId: leave.doctorId,
      leaveType: leave.leaveType,
      startDate: leave.startDate,
      endDate: leave.endDate,
      reason: leave.reason
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setLeaves(leaves.filter(leave => leave.id !== id))
    toast({
      title: "Success",
      description: "Doctor leave deleted successfully",
    })
  }

  const updateLeaveStatus = (id: string, status: "approved" | "pending" | "rejected") => {
    setLeaves(leaves.map(leave => 
      leave.id === id ? { ...leave, status } : leave
    ))
    toast({
      title: "Success",
      description: `Leave request ${status} successfully`,
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "default"
      case "pending":
        return "secondary"
      case "rejected":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const isDateInPast = (dateString: string) => {
    return new Date(dateString) < new Date()
  }

  const getCurrentLeaves = () => {
    const today = new Date().toISOString().split('T')[0]
    return leaves.filter(leave => 
      leave.status === "approved" && 
      leave.startDate <= today && 
      leave.endDate >= today
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <UserX className="h-5 w-5 text-primary" />
            <div>
              <CardTitle>Doctor Leave Management</CardTitle>
              <p className="text-sm text-muted-foreground">Manage doctor availability and leave requests</p>
            </div>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setEditingLeave(null)
                setFormData({ doctorId: "", leaveType: "", startDate: "", endDate: "", reason: "" })
              }}>
                <Plus className="mr-2 h-4 w-4" />
                Add Leave Request
              </Button>
            </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>
                    {editingLeave ? "Edit Leave Request" : "Add New Leave Request"}
                  </DialogTitle>
                  <DialogDescription>
                    {editingLeave ? "Update the leave request details below." : "Create a new leave request for a doctor."}
                  </DialogDescription>
                </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="doctor-select">Doctor *</Label>
                  <Select value={formData.doctorId} onValueChange={(value) => setFormData({ ...formData, doctorId: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockDoctors.map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.id}>
                          {doctor.name} - {doctor.specialization}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="leave-type">Leave Type *</Label>
                  <Select value={formData.leaveType} onValueChange={(value) => setFormData({ ...formData, leaveType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                      {leaveTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Start Date *</Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="end-date">End Date *</Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="leave-reason">Reason</Label>
                  <Textarea
                    id="leave-reason"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    placeholder="Optional reason for leave"
                    rows={3}
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="flex-1">
                    {editingLeave ? "Update Leave" : "Submit Request"}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Leaves Alert */}
        {getCurrentLeaves().length > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CalendarX className="h-4 w-4 text-orange-600" />
              <span className="font-medium text-orange-800">Doctors Currently on Leave</span>
            </div>
            <div className="space-y-1">
              {getCurrentLeaves().map((leave) => (
                <p key={leave.id} className="text-sm text-orange-700">
                  {leave.doctorName} - {leave.leaveType} (Until {leave.endDate})
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaves.map((leave) => (
                <TableRow key={leave.id}>
                  <TableCell className="font-medium">{leave.doctorName}</TableCell>
                  <TableCell>{leave.leaveType}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{leave.startDate}</div>
                      <div className="text-muted-foreground">to {leave.endDate}</div>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{leave.reason || "-"}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <Badge variant={getStatusColor(leave.status)}>
                        {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                      </Badge>
                      {leave.status === "pending" && (
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2 text-xs text-green-600 hover:text-green-700"
                            onClick={() => updateLeaveStatus(leave.id, "approved")}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2 text-xs text-red-600 hover:text-red-700"
                            onClick={() => updateLeaveStatus(leave.id, "rejected")}
                          >
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(leave)}
                        disabled={isDateInPast(leave.startDate)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(leave.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}