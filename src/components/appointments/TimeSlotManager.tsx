import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Clock,
  Plus,
  Edit,
  Trash2
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TimeSlot {
  id: string
  name: string
  startTime: string
  endTime: string
  duration: number // in minutes
  daysOfWeek: string[]
  isActive: boolean
  createdAt: string
}

const mockTimeSlots: TimeSlot[] = [
  {
    id: "1",
    name: "Morning Slot",
    startTime: "09:00",
    endTime: "12:00",
    duration: 30,
    daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    isActive: true,
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    name: "Afternoon Slot",
    startTime: "14:00",
    endTime: "17:00",
    duration: 30,
    daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    isActive: true,
    createdAt: "2024-01-15"
  },
  {
    id: "3",
    name: "Saturday Morning",
    startTime: "10:00",
    endTime: "13:00",
    duration: 45,
    daysOfWeek: ["Saturday"],
    isActive: true,
    createdAt: "2024-01-15"
  }
]

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export function TimeSlotManager() {
  const { toast } = useToast()
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>(mockTimeSlots)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingSlot, setEditingSlot] = useState<TimeSlot | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    startTime: "",
    endTime: "",
    duration: 30,
    daysOfWeek: [] as string[]
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.startTime || !formData.endTime) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    if (formData.daysOfWeek.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one day of the week",
        variant: "destructive",
      })
      return
    }

    if (editingSlot) {
      // Update existing slot
      setTimeSlots(timeSlots.map(slot => 
        slot.id === editingSlot.id 
          ? { 
              ...slot, 
              name: formData.name,
              startTime: formData.startTime,
              endTime: formData.endTime,
              duration: formData.duration,
              daysOfWeek: formData.daysOfWeek
            }
          : slot
      ))
      toast({
        title: "Success",
        description: "Time slot updated successfully",
      })
    } else {
      // Create new slot
      const newSlot: TimeSlot = {
        id: Date.now().toString(),
        name: formData.name,
        startTime: formData.startTime,
        endTime: formData.endTime,
        duration: formData.duration,
        daysOfWeek: formData.daysOfWeek,
        isActive: true,
        createdAt: new Date().toISOString().split('T')[0]
      }
      setTimeSlots([...timeSlots, newSlot])
      toast({
        title: "Success",
        description: "Time slot created successfully",
      })
    }

    // Reset form
    setFormData({ name: "", startTime: "", endTime: "", duration: 30, daysOfWeek: [] })
    setEditingSlot(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (slot: TimeSlot) => {
    setEditingSlot(slot)
    setFormData({
      name: slot.name,
      startTime: slot.startTime,
      endTime: slot.endTime,
      duration: slot.duration,
      daysOfWeek: slot.daysOfWeek
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setTimeSlots(timeSlots.filter(slot => slot.id !== id))
    toast({
      title: "Success",
      description: "Time slot deleted successfully",
    })
  }

  const toggleStatus = (id: string) => {
    setTimeSlots(timeSlots.map(slot => 
      slot.id === id ? { ...slot, isActive: !slot.isActive } : slot
    ))
    toast({
      title: "Success",
      description: "Time slot status updated successfully",
    })
  }

  const handleDayToggle = (day: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        daysOfWeek: [...formData.daysOfWeek, day]
      })
    } else {
      setFormData({
        ...formData,
        daysOfWeek: formData.daysOfWeek.filter(d => d !== day)
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Clock className="h-5 w-5 text-primary" />
            <div>
              <CardTitle>Time Slots</CardTitle>
              <p className="text-sm text-muted-foreground">Manage available appointment time slots</p>
            </div>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setEditingSlot(null)
                setFormData({ name: "", startTime: "", endTime: "", duration: 30, daysOfWeek: [] })
              }}>
                <Plus className="mr-2 h-4 w-4" />
                Add Time Slot
              </Button>
            </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>
                    {editingSlot ? "Edit Time Slot" : "Add New Time Slot"}
                  </DialogTitle>
                  <DialogDescription>
                    {editingSlot ? "Update the time slot details below." : "Create a new time slot for appointments."}
                  </DialogDescription>
                </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="slot-name">Slot Name *</Label>
                  <Input
                    id="slot-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter slot name"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-time">Start Time *</Label>
                    <Input
                      id="start-time"
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="end-time">End Time *</Label>
                    <Input
                      id="end-time"
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slot-duration">Slot Duration (minutes) *</Label>
                  <Input
                    id="slot-duration"
                    type="number"
                    min="15"
                    max="180"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 30 })}
                    placeholder="30"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <Label>Days of Week *</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {daysOfWeek.map((day) => (
                      <div key={day} className="flex items-center space-x-2">
                        <Checkbox
                          id={day}
                          checked={formData.daysOfWeek.includes(day)}
                          onCheckedChange={(checked) => handleDayToggle(day, checked as boolean)}
                        />
                        <Label htmlFor={day} className="text-sm">{day}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="flex-1">
                    {editingSlot ? "Update Slot" : "Create Slot"}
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
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {timeSlots.map((slot) => (
                <TableRow key={slot.id}>
                  <TableCell className="font-medium">{slot.name}</TableCell>
                  <TableCell>{slot.startTime} - {slot.endTime}</TableCell>
                  <TableCell>{slot.duration} min</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {slot.daysOfWeek.map((day) => (
                        <Badge key={day} variant="outline" className="text-xs">
                          {day.slice(0, 3)}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleStatus(slot.id)}
                    >
                      <Badge variant={slot.isActive ? "default" : "secondary"}
                             className={slot.isActive ? 'text-white' : ''}
                             style={slot.isActive ? { backgroundColor: '#912D8E' } : {}}>
                        {slot.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </Button>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(slot)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(slot.id)}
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