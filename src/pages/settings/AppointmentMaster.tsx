import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, Plus, Edit, Trash2, ArrowLeft, Home, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { TimeSlotManager } from "@/components/appointments/TimeSlotManager";
import { DoctorLeaveManager } from "@/components/appointments/DoctorLeaveManager";
interface AppointmentPurpose {
  id: string;
  code: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: string;
}
const mockPurposes: AppointmentPurpose[] = [{
  id: "1",
  code: "CONSULTATION",
  name: "Initial Consultation",
  description: "First-time patient consultation and assessment",
  isActive: true,
  createdAt: "2024-01-15"
}, {
  id: "2",
  code: "FOLLOWUP",
  name: "Follow-up Visit",
  description: "Regular follow-up appointment for ongoing treatment",
  isActive: true,
  createdAt: "2024-01-15"
}, {
  id: "3",
  code: "PROCEDURE",
  name: "Medical Procedure",
  description: "Scheduled medical procedure or treatment",
  isActive: true,
  createdAt: "2024-01-15"
}];
export function AppointmentMaster() {
  const {
    toast
  } = useToast();
  const [purposes, setPurposes] = useState<AppointmentPurpose[]>(mockPurposes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPurpose, setEditingPurpose] = useState<AppointmentPurpose | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Purpose name is required",
        variant: "destructive"
      });
      return;
    }
    if (editingPurpose) {
      // Update existing purpose
      setPurposes(purposes.map(purpose => purpose.id === editingPurpose.id ? {
        ...purpose,
        name: formData.name,
        description: formData.description
      } : purpose));
      toast({
        title: "Success",
        description: "Appointment purpose updated successfully"
      });
    } else {
      // Create new purpose
      const newPurpose: AppointmentPurpose = {
        id: Date.now().toString(),
        code: formData.name.toUpperCase().replace(/\s+/g, '_'),
        name: formData.name,
        description: formData.description,
        isActive: true,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setPurposes([...purposes, newPurpose]);
      toast({
        title: "Success",
        description: "Appointment purpose created successfully"
      });
    }

    // Reset form
    setFormData({
      name: "",
      description: ""
    });
    setEditingPurpose(null);
    setIsDialogOpen(false);
  };
  const handleEdit = (purpose: AppointmentPurpose) => {
    setEditingPurpose(purpose);
    setFormData({
      name: purpose.name,
      description: purpose.description
    });
    setIsDialogOpen(true);
  };
  const handleDelete = (id: string) => {
    setPurposes(purposes.filter(purpose => purpose.id !== id));
    toast({
      title: "Success",
      description: "Appointment purpose deleted successfully"
    });
  };
  const toggleStatus = (id: string) => {
    setPurposes(purposes.map(purpose => purpose.id === id ? {
      ...purpose,
      isActive: !purpose.isActive
    } : purpose));
    toast({
      title: "Success",
      description: "Purpose status updated successfully"
    });
  };
  return <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary flex items-center space-x-1">
          <Home className="h-4 w-4" />
          <span>Dashboard</span>
        </Link>
        <span>/</span>
        <Link to="/settings" className="hover:text-primary">Settings</Link>
        <span>/</span>
        <span className="text-foreground">Appointment Settings</span>
      </div>

      {/* Back Button */}
      <div className="flex items-center space-x-4">
        <Link to="/settings">
          <Button variant="outline" size="sm" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Settings</span>
          </Button>
        </Link>
      </div>

      {/* Header */}
      <div className="rounded-lg p-6 text-primary-foreground bg-[#912d8e]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Appointment Settings</h1>
              <p>Manage appointment purposes and configurations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Purposes Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Target className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Appointment Purposes</CardTitle>
                <p className="text-sm text-muted-foreground">Define different types and purposes of appointments</p>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => {
                setEditingPurpose(null);
                setFormData({
                  name: "",
                  description: ""
                });
              }} className="text-white" style={{ backgroundColor: '#912D8E' }}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Purpose
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {editingPurpose ? "Edit Appointment Purpose" : "Add New Appointment Purpose"}
                  </DialogTitle>
                  <DialogDescription>
                    {editingPurpose ? "Update the appointment purpose details below." : "Create a new appointment purpose type."}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="purpose-name">Purpose Name *</Label>
                    <Input id="purpose-name" value={formData.name} onChange={e => setFormData({
                    ...formData,
                    name: e.target.value
                  })} placeholder="Enter purpose name" required />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="purpose-description">Description</Label>
                    <Textarea id="purpose-description" value={formData.description} onChange={e => setFormData({
                    ...formData,
                    description: e.target.value
                  })} placeholder="Enter purpose description" rows={3} />
                  </div>


                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1">
                      {editingPurpose ? "Update Purpose" : "Create Purpose"}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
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
                  <TableHead>Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purposes.map(purpose => <TableRow key={purpose.id}>
                    <TableCell className="font-mono text-sm">{purpose.code}</TableCell>
                    <TableCell className="font-medium">{purpose.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                      {purpose.description}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" onClick={() => toggleStatus(purpose.id)}>
                        <Badge variant={purpose.isActive ? "default" : "secondary"}
                               className={purpose.isActive ? 'text-white' : ''}
                               style={purpose.isActive ? { backgroundColor: '#912D8E' } : {}}>
                          {purpose.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(purpose)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(purpose.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>)}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      
      {/* Time Slots Section */}
      <TimeSlotManager />
      
      {/* Doctor Leave Management Section */}
      <DoctorLeaveManager />
    </div>;
}