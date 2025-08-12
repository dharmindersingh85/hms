import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Star,
  ChevronRight,
  Plus,
  FileText,
  Download
} from "lucide-react";

const mockUpcomingAppointments = [
  { 
    id: 1, 
    doctor: "Dr. Anjali Smith", 
    specialty: "Fertility Specialist", 
    date: "March 15, 2024", 
    time: "10:00 AM",
    type: "Consultation",
    status: "confirmed"
  },
  { 
    id: 2, 
    doctor: "Dr. Rajesh Patel", 
    specialty: "IVF Specialist", 
    date: "March 22, 2024", 
    time: "2:30 PM",
    type: "Follow-up",
    status: "pending"
  }
];

const mockDoctors = [
  { 
    name: "Dr. Anjali Smith", 
    specialty: "Fertility Specialist", 
    rating: 4.9, 
    experience: "15+ years",
    availability: "Available Today"
  },
  { 
    name: "Dr. Rajesh Patel", 
    specialty: "IVF Specialist", 
    rating: 4.8, 
    experience: "12+ years",
    availability: "Available Tomorrow"
  },
  { 
    name: "Dr. Priya Kumar", 
    specialty: "Reproductive Endocrinology", 
    rating: 4.9, 
    experience: "18+ years",
    availability: "Available Today"
  }
];

const mockRecentReports = [
  { name: "Blood Test Results", date: "Mar 10, 2024", type: "Lab Report" },
  { name: "Ultrasound Report", date: "Mar 8, 2024", type: "Imaging" },
  { name: "Hormone Level Analysis", date: "Mar 5, 2024", type: "Lab Report" }
];

export function PatientDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Welcome back, Sarah</h2>
          <p className="text-muted-foreground">Manage your appointments and health journey</p>
        </div>
        <Button variant="default" size="lg">
          <Plus className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">2</div>
                <div className="text-sm text-muted-foreground">Upcoming Appointments</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-success/10 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-success" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">5</div>
                <div className="text-sm text-muted-foreground">Recent Reports</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-medical/10 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-medical" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">8</div>
                <div className="text-sm text-muted-foreground">Total Visits</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Appointments */}
        <Card className="lg:col-span-2 border-border shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Upcoming Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockUpcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="p-4 bg-accent/30 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {appointment.doctor.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-foreground">{appointment.doctor}</div>
                        <div className="text-sm text-muted-foreground">{appointment.specialty}</div>
                      </div>
                    </div>
                    <Badge variant={appointment.status === 'confirmed' ? 'default' : 'secondary'} 
                           className={appointment.status === 'confirmed' ? 'text-white' : ''} 
                           style={appointment.status === 'confirmed' ? { backgroundColor: '#912D8E' } : {}}>
                      {appointment.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {appointment.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {appointment.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      {appointment.type}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Appointments
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRecentReports.map((report, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-accent/20 rounded-lg">
                  <div>
                    <div className="font-medium text-foreground text-sm">{report.name}</div>
                    <div className="text-xs text-muted-foreground">{report.date} • {report.type}</div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Reports
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Our Doctors */}
      <Card className="border-border shadow-soft">
        <CardHeader>
          <CardTitle>Our Specialist Doctors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockDoctors.map((doctor, index) => (
              <div key={index} className="p-4 bg-accent/20 rounded-lg border border-border hover:shadow-medical transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-medical text-medical-foreground">
                      {doctor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{doctor.name}</div>
                    <div className="text-sm text-muted-foreground">{doctor.specialty}</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-medium">{doctor.rating}</span>
                    <span className="text-muted-foreground">• {doctor.experience}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-success rounded-full"></div>
                    <span className="text-success font-medium">{doctor.availability}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Book Appointment
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}