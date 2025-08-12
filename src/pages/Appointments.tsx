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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Plus, Search, Filter, Eye, Edit, Trash2, Home } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { useToast } from "@/hooks/use-toast";
interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  doctor: string;
  specialty: string;
  appointmentType: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "cancelled" | "completed";
  notes?: string;
  // Additional patient/details fields (optional)
  dob?: string;
  gender?: "Male" | "Female" | "Other";
  email?: string;
  mobile?: string;
  altMobile?: string;
  country?: string;
  state?: string;
  city?: string;
  purpose?: string;
}
const mockAppointments: Appointment[] = [{
  id: "1",
  patientName: "Sarah Johnson",
  patientId: "P001",
  doctor: "Dr. Michael Chen",
  specialty: "IVF Specialist",
  appointmentType: "Initial Consultation",
  date: "2024-02-15",
  time: "10:00 AM",
  status: "confirmed",
  notes: "First consultation for IVF treatment"
}, {
  id: "2",
  patientName: "Emily Davis",
  patientId: "P002",
  doctor: "Dr. Sarah Wilson",
  specialty: "Fertility Specialist",
  appointmentType: "Follow-up",
  date: "2024-02-15",
  time: "11:30 AM",
  status: "confirmed"
}, {
  id: "3",
  patientName: "Michael Brown",
  patientId: "P003",
  doctor: "Dr. Robert Taylor",
  specialty: "Andrologist",
  appointmentType: "Consultation",
  date: "2024-02-15",
  time: "2:00 PM",
  status: "pending"
}, {
  id: "4",
  patientName: "Jessica Miller",
  patientId: "P004",
  doctor: "Dr. Michael Chen",
  specialty: "IVF Specialist",
  appointmentType: "Procedure",
  date: "2024-02-16",
  time: "9:00 AM",
  status: "completed"
}, {
  id: "5",
  patientName: "David Wilson",
  patientId: "P005",
  doctor: "Dr. Sarah Wilson",
  specialty: "Fertility Specialist",
  appointmentType: "Follow-up",
  date: "2024-02-16",
  time: "3:30 PM",
  status: "cancelled"
}];
const mockDoctors = [{
  id: "1",
  name: "Dr. Michael Chen",
  specialty: "IVF Specialist"
}, {
  id: "2",
  name: "Dr. Sarah Wilson",
  specialty: "Fertility Specialist"
}, {
  id: "3",
  name: "Dr. Robert Taylor",
  specialty: "Andrologist"
}, {
  id: "4",
  name: "Dr. Emily Davis",
  specialty: "Gynecologist"
}];
const appointmentTypes = ["Initial Consultation", "Follow-up", "Procedure", "Lab Work", "Ultrasound", "IVF Transfer", "Monitoring"];
const locationData: Record<string, Record<string, string[]>> = {
  India: {
    Maharashtra: ["Mumbai", "Pune", "Nagpur"],
    Delhi: ["New Delhi"],
    Karnataka: ["Bengaluru", "Mysuru"]
  },
  USA: {
    California: ["Los Angeles", "San Francisco", "San Diego"],
    "New York": ["New York City", "Buffalo", "Rochester"],
    Texas: ["Houston", "Dallas", "Austin"]
  },
  UAE: {
    Dubai: ["Dubai"],
    "Abu Dhabi": ["Abu Dhabi"]
  }
};
export function Appointments() {
  const {
    toast
  } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [formData, setFormData] = useState({
    patientName: "",
    dob: "",
    gender: "",
    email: "",
    mobile: "",
    altMobile: "",
    country: "",
    state: "",
    city: "",
    doctorId: "",
    purpose: "",
    date: "",
    time: "",
    notes: ""
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const countries = Object.keys(locationData);
  const states = formData.country ? Object.keys(locationData[formData.country] || {}) : [];
  const cities = formData.country && formData.state ? locationData[formData.country]?.[formData.state] || [] : [];
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default";
      case "pending":
        return "secondary";
      case "cancelled":
        return "destructive";
      case "completed":
        return "outline";
      default:
        return "secondary";
    }
  };
  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) || appointment.patientId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || appointment.status === statusFilter;
    const matchesDate = dateFilter === "all" || appointment.date === dateFilter;
    return matchesSearch && matchesStatus && matchesDate;
  });
  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientName || !formData.dob || !formData.gender || !formData.mobile || !formData.country || !formData.state || !formData.city || !formData.doctorId || !formData.purpose || !formData.date || !formData.time) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }
    const selectedDoctor = mockDoctors.find(doc => doc.id === formData.doctorId);
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      patientName: formData.patientName,
      patientId: `P${Date.now()}`,
      doctor: selectedDoctor?.name || "",
      specialty: selectedDoctor?.specialty || "",
      appointmentType: formData.purpose,
      // keep table compatibility
      date: formData.date,
      time: formData.time,
      status: "pending",
      notes: formData.notes,
      // extra details
      dob: formData.dob,
      gender: formData.gender as "Male" | "Female" | "Other",
      email: formData.email,
      mobile: formData.mobile,
      altMobile: formData.altMobile,
      country: formData.country,
      state: formData.state,
      city: formData.city,
      purpose: formData.purpose
    };
    setAppointments([newAppointment, ...appointments]);

    // Reset form
    setFormData({
      patientName: "",
      dob: "",
      gender: "",
      email: "",
      mobile: "",
      altMobile: "",
      country: "",
      state: "",
      city: "",
      doctorId: "",
      purpose: "",
      date: "",
      time: "",
      notes: ""
    });
    setIsDialogOpen(false);
    toast({
      title: "Success",
      description: "Appointment created successfully"
    });
  };
  const handleDelete = (id: string) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
    toast({
      title: "Success",
      description: "Appointment deleted successfully"
    });
  };
  return <AppLayout>
      <div className="space-y-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary flex items-center space-x-1">
            <Home className="h-4 w-4" />
            <span>Dashboard</span>
          </Link>
          <span>/</span>
          <span className="text-foreground">Appointments</span>
        </div>

        {/* Header */}
        <div className="rounded-lg p-6 text-primary-foreground bg-[#912d8e]">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Appointments</h1>
                <p>Manage patient appointments and schedules</p>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
              <Button onClick={() => {
                setFormData({
                  patientName: "",
                  dob: "",
                  gender: "",
                  email: "",
                  mobile: "",
                  altMobile: "",
                  country: "",
                  state: "",
                  city: "",
                  doctorId: "",
                  purpose: "",
                  date: "",
                  time: "",
                  notes: ""
                });
              }} className="text-slate-50 bg-[#f99d1c]">
                  <Plus className="mr-2 h-4 w-4" />
                  New Appointment
                </Button>
              </DialogTrigger>
              <DialogContent className="w-[95vw] sm:w-full max-w-3xl">
                <DialogHeader>
                  <DialogTitle>Create New Appointment</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to schedule a new appointment.
                  </DialogDescription>
                </DialogHeader>
              <form onSubmit={handleCreateAppointment} className="space-y-4">
  {/* Patient Information */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="space-y-2">
      <Label htmlFor="patient-name">Patient Name *</Label>
      <Input id="patient-name" value={formData.patientName} onChange={e => setFormData({
                      ...formData,
                      patientName: e.target.value
                    })} placeholder="Enter patient name" required />
    </div>
    <div className="space-y-2">
      <Label htmlFor="dob">DOB *</Label>
      <Input id="dob" type="date" value={formData.dob} onChange={e => setFormData({
                      ...formData,
                      dob: e.target.value
                    })} required />
    </div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="space-y-2">
      <Label htmlFor="gender">Gender *</Label>
      <Select value={formData.gender} onValueChange={value => setFormData({
                      ...formData,
                      gender: value
                    })}>
        <SelectTrigger>
          <SelectValue placeholder="Select gender" />
        </SelectTrigger>
        <SelectContent className="z-50">
          <SelectItem value="Male">Male</SelectItem>
          <SelectItem value="Female">Female</SelectItem>
          <SelectItem value="Other">Other</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={formData.email} onChange={e => setFormData({
                      ...formData,
                      email: e.target.value
                    })} placeholder="Enter email address" />
    </div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="space-y-2">
      <Label htmlFor="mobile">Mobile *</Label>
      <Input id="mobile" type="tel" value={formData.mobile} onChange={e => setFormData({
                      ...formData,
                      mobile: e.target.value
                    })} placeholder="Enter mobile number" required />
    </div>
    <div className="space-y-2">
      <Label htmlFor="alt-mobile">Alternate Mobile</Label>
      <Input id="alt-mobile" type="tel" value={formData.altMobile} onChange={e => setFormData({
                      ...formData,
                      altMobile: e.target.value
                    })} placeholder="Enter alternate mobile number" />
    </div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    <div className="space-y-2">
      <Label htmlFor="country">Country *</Label>
      <Select value={formData.country} onValueChange={value => setFormData({
                      ...formData,
                      country: value,
                      state: "",
                      city: ""
                    })}>
        <SelectTrigger>
          <SelectValue placeholder="Select country" />
        </SelectTrigger>
        <SelectContent className="z-50">
          {countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-2">
      <Label htmlFor="state">State *</Label>
      <Select disabled={!states.length} value={formData.state} onValueChange={value => setFormData({
                      ...formData,
                      state: value,
                      city: ""
                    })}>
        <SelectTrigger>
          <SelectValue placeholder="Select state" />
        </SelectTrigger>
        <SelectContent className="z-50">
          {states.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-2">
      <Label htmlFor="city">City *</Label>
      <Select disabled={!cities.length} value={formData.city} onValueChange={value => setFormData({
                      ...formData,
                      city: value
                    })}>
        <SelectTrigger>
          <SelectValue placeholder="Select city" />
        </SelectTrigger>
        <SelectContent className="z-50">
          {cities.map(ct => <SelectItem key={ct} value={ct}>{ct}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  </div>

  {/* Doctor and Purpose */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="space-y-2">
      <Label htmlFor="doctor-select">Doctor *</Label>
      <Select value={formData.doctorId} onValueChange={value => setFormData({
                      ...formData,
                      doctorId: value
                    })}>
        <SelectTrigger>
          <SelectValue placeholder="Select a doctor" />
        </SelectTrigger>
        <SelectContent className="z-50">
          {mockDoctors.map(doctor => <SelectItem key={doctor.id} value={doctor.id}>
              {doctor.name} - {doctor.specialty}
            </SelectItem>)}
        </SelectContent>
      </Select>
    </div>

    <div className="space-y-2">
      <Label htmlFor="purpose">Purpose *</Label>
      <Select value={formData.purpose} onValueChange={value => setFormData({
                      ...formData,
                      purpose: value
                    })}>
        <SelectTrigger>
          <SelectValue placeholder="Select purpose" />
        </SelectTrigger>
        <SelectContent className="z-50">
          {appointmentTypes.map(type => <SelectItem key={type} value={type}>
              {type}
            </SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  </div>

  {/* Date & Time */}
  <div className="grid grid-cols-2 gap-4">
    <div className="space-y-2">
      <Label htmlFor="appointment-date">Date *</Label>
      <Input id="appointment-date" type="date" value={formData.date} onChange={e => setFormData({
                      ...formData,
                      date: e.target.value
                    })} required />
    </div>
    <div className="space-y-2">
      <Label htmlFor="appointment-time">Time *</Label>
      <Input id="appointment-time" type="time" value={formData.time} onChange={e => setFormData({
                      ...formData,
                      time: e.target.value
                    })} required />
    </div>
  </div>

  <div className="space-y-2">
    <Label htmlFor="appointment-notes">Notes</Label>
    <Textarea id="appointment-notes" value={formData.notes} onChange={e => setFormData({
                    ...formData,
                    notes: e.target.value
                  })} placeholder="Optional appointment notes" rows={3} />
  </div>

  <div className="sticky bottom-0 left-0 right-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t mt-2 pt-4 flex gap-2 z-10">
    <Button type="submit" className="flex-1">
      Create Appointment
    </Button>
    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
      Cancel
    </Button>
  </div>
              </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle>Filter Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search by patient name, ID, or doctor..." className="pl-10" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Input type="date" className="w-full sm:w-40" value={dateFilter === "all" ? "" : dateFilter} onChange={e => setDateFilter(e.target.value || "all")} />
            </div>
          </CardContent>
        </Card>

        {/* Appointments Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Appointments ({filteredAppointments.length})</CardTitle>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAppointments.map(appointment => <TableRow key={appointment.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{appointment.patientName}</div>
                          <div className="text-sm text-muted-foreground">ID: {appointment.patientId}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{appointment.doctor}</div>
                          <div className="text-sm text-muted-foreground">{appointment.specialty}</div>
                        </div>
                      </TableCell>
                      <TableCell>{appointment.appointmentType}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{appointment.date}</div>
                          <div className="text-sm text-muted-foreground">{appointment.time}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(appointment.status)}
                               className={appointment.status === 'confirmed' ? 'text-white' : ''}
                               style={appointment.status === 'confirmed' ? { backgroundColor: '#912D8E' } : {}}>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => {
                        setSelectedAppointment(appointment);
                        setIsViewDialogOpen(true);
                      }}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => {
                        setSelectedAppointment(appointment);
                        setFormData({
                          patientName: appointment.patientName,
                          dob: appointment.dob || "",
                          gender: appointment.gender || "",
                          email: appointment.email || "",
                          mobile: appointment.mobile || "",
                          altMobile: appointment.altMobile || "",
                          country: appointment.country || "",
                          state: appointment.state || "",
                          city: appointment.city || "",
                          doctorId: mockDoctors.find(d => d.name === appointment.doctor)?.id || "",
                          purpose: appointment.purpose || appointment.appointmentType,
                          date: appointment.date,
                          time: appointment.time,
                          notes: appointment.notes || ""
                        });
                        setIsEditDialogOpen(true);
                      }}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(appointment.id)}>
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

        {/* View Appointment Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="w-[95vw] sm:w-full max-w-2xl">
            <DialogHeader>
              <DialogTitle>View Appointment Details</DialogTitle>
              <DialogDescription>
                Complete appointment information
              </DialogDescription>
            </DialogHeader>
            {selectedAppointment && <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Patient Name</Label>
                    <p className="text-sm font-medium">{selectedAppointment.patientName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Patient ID</Label>
                    <p className="text-sm font-medium">{selectedAppointment.patientId}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                    <p className="text-sm font-medium">{selectedAppointment.dob || "Not provided"}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Gender</Label>
                    <p className="text-sm font-medium">{selectedAppointment.gender || "Not provided"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Email</Label>
                    <p className="text-sm font-medium">{selectedAppointment.email || "Not provided"}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Mobile</Label>
                    <p className="text-sm font-medium">{selectedAppointment.mobile || "Not provided"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Country</Label>
                    <p className="text-sm font-medium">{selectedAppointment.country || "Not provided"}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">State</Label>
                    <p className="text-sm font-medium">{selectedAppointment.state || "Not provided"}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">City</Label>
                    <p className="text-sm font-medium">{selectedAppointment.city || "Not provided"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Doctor</Label>
                    <p className="text-sm font-medium">{selectedAppointment.doctor}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Specialty</Label>
                    <p className="text-sm font-medium">{selectedAppointment.specialty}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Appointment Type</Label>
                    <p className="text-sm font-medium">{selectedAppointment.appointmentType}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Date</Label>
                    <p className="text-sm font-medium">{selectedAppointment.date}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Time</Label>
                    <p className="text-sm font-medium">{selectedAppointment.time}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Status</Label>
                    <Badge variant={getStatusColor(selectedAppointment.status)} 
                           className={selectedAppointment.status === 'confirmed' ? 'w-fit text-white' : 'w-fit'}
                           style={selectedAppointment.status === 'confirmed' ? { backgroundColor: '#912D8E' } : {}}>
                      {selectedAppointment.status.charAt(0).toUpperCase() + selectedAppointment.status.slice(1)}
                    </Badge>
                  </div>
                </div>
                {selectedAppointment.notes && <div>
                    <Label className="text-sm font-medium text-muted-foreground">Notes</Label>
                    <p className="text-sm">{selectedAppointment.notes}</p>
                  </div>}
                <div className="flex justify-end pt-4">
                  <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
                </div>
              </div>}
          </DialogContent>
        </Dialog>

        {/* Edit Appointment Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="w-[95vw] sm:w-full max-w-3xl">
            <DialogHeader>
              <DialogTitle>Edit Appointment</DialogTitle>
              <DialogDescription>
                Update appointment details below.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={e => {
            e.preventDefault();
            if (selectedAppointment) {
              const updatedAppointment = {
                ...selectedAppointment,
                patientName: formData.patientName,
                dob: formData.dob,
                gender: formData.gender as "Male" | "Female" | "Other",
                email: formData.email,
                mobile: formData.mobile,
                altMobile: formData.altMobile,
                country: formData.country,
                state: formData.state,
                city: formData.city,
                doctor: mockDoctors.find(d => d.id === formData.doctorId)?.name || "",
                specialty: mockDoctors.find(d => d.id === formData.doctorId)?.specialty || "",
                appointmentType: formData.purpose,
                purpose: formData.purpose,
                date: formData.date,
                time: formData.time,
                notes: formData.notes
              };
              setAppointments(appointments.map(apt => apt.id === selectedAppointment.id ? updatedAppointment : apt));
              setIsEditDialogOpen(false);
              toast({
                title: "Success",
                description: "Appointment updated successfully"
              });
            }
          }} className="space-y-4">
              {/* Same form fields as create but with edit functionality */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-patient-name">Patient Name *</Label>
                  <Input id="edit-patient-name" value={formData.patientName} onChange={e => setFormData({
                  ...formData,
                  patientName: e.target.value
                })} placeholder="Enter patient name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-dob">DOB *</Label>
                  <Input id="edit-dob" type="date" value={formData.dob} onChange={e => setFormData({
                  ...formData,
                  dob: e.target.value
                })} required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={value => setFormData({
                  ...formData,
                  gender: value
                })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email</Label>
                  <Input id="edit-email" type="email" value={formData.email} onChange={e => setFormData({
                  ...formData,
                  email: e.target.value
                })} placeholder="Enter email address" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-mobile">Mobile *</Label>
                  <Input id="edit-mobile" type="tel" value={formData.mobile} onChange={e => setFormData({
                  ...formData,
                  mobile: e.target.value
                })} placeholder="Enter mobile number" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-alt-mobile">Alternate Mobile</Label>
                  <Input id="edit-alt-mobile" type="tel" value={formData.altMobile} onChange={e => setFormData({
                  ...formData,
                  altMobile: e.target.value
                })} placeholder="Enter alternate mobile number" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-doctor-select">Doctor *</Label>
                  <Select value={formData.doctorId} onValueChange={value => setFormData({
                  ...formData,
                  doctorId: value
                })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockDoctors.map(doctor => <SelectItem key={doctor.id} value={doctor.id}>
                          {doctor.name} - {doctor.specialty}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-purpose">Purpose *</Label>
                  <Select value={formData.purpose} onValueChange={value => setFormData({
                  ...formData,
                  purpose: value
                })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      {appointmentTypes.map(type => <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-appointment-date">Date *</Label>
                  <Input id="edit-appointment-date" type="date" value={formData.date} onChange={e => setFormData({
                  ...formData,
                  date: e.target.value
                })} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-appointment-time">Time *</Label>
                  <Input id="edit-appointment-time" type="time" value={formData.time} onChange={e => setFormData({
                  ...formData,
                  time: e.target.value
                })} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-appointment-notes">Notes</Label>
                <Textarea id="edit-appointment-notes" value={formData.notes} onChange={e => setFormData({
                ...formData,
                notes: e.target.value
              })} placeholder="Optional appointment notes" rows={3} />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  Update Appointment
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>;
}