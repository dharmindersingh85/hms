import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  Users, 
  Clock, 
  UserCheck, 
  AlertCircle, 
  TrendingUp,
  Plus,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

const mockAppointments = [
  { id: 1, patient: "Sarah Johnson", time: "09:00 AM", doctor: "Dr. Smith", status: "confirmed", type: "Consultation" },
  { id: 2, patient: "Mike Chen", time: "09:30 AM", doctor: "Dr. Patel", status: "pending", type: "Follow-up" },
  { id: 3, patient: "Emma Wilson", time: "10:00 AM", doctor: "Dr. Smith", status: "checked-in", type: "IVF Treatment" },
  { id: 4, patient: "David Brown", time: "10:30 AM", doctor: "Dr. Kumar", status: "no-show", type: "Consultation" },
];

const mockStats = [
  { title: "Today's Appointments", value: "24", icon: Calendar, trend: "+12%", color: "primary" },
  { title: "Checked In", value: "18", icon: UserCheck, trend: "+8%", color: "success" },
  { title: "Pending Approvals", value: "6", icon: Clock, trend: "-2%", color: "medical" },
  { title: "No Shows", value: "2", icon: AlertCircle, trend: "-15%", color: "destructive" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmed': return 'text-white bg-[#912D8E]';
    case 'pending': return 'bg-medical text-medical-foreground';
    case 'checked-in': return 'bg-success text-success-foreground';
    case 'no-show': return 'bg-destructive text-destructive-foreground';
    default: return 'bg-muted text-muted-foreground';
  }
};

export function StaffDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Good Morning, Staff</h2>
          <p className="text-muted-foreground">Here's what's happening at Jindal IVF today</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Search className="mr-2 h-4 w-4" />
            Search Patient
          </Button>
          <Button variant="default" size="sm">
            <Plus className="mr-2 h-4 w-4" />
            New Appointment
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockStats.map((stat, index) => (
          <Card key={index} className="border-border shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 text-${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <Badge 
                  variant={stat.trend.startsWith('+') ? 'default' : 'destructive'}
                  className="text-xs"
                >
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {stat.trend}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <Card className="lg:col-span-2 border-border shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Today's Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-accent/30 rounded-lg border border-border">
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-medium text-primary">
                      {appointment.time}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{appointment.patient}</div>
                      <div className="text-sm text-muted-foreground">
                        {appointment.doctor} • {appointment.type}
                      </div>
                    </div>
                  </div>
                  <Badge className={getStatusColor(appointment.status)}>
                    {appointment.status.replace('-', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              Register New Patient
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule Appointment
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Clock className="mr-2 h-4 w-4" />
              Manage Slots
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Search className="mr-2 h-4 w-4" />
              Patient Lookup
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Search Section */}
      <Card className="border-border shadow-soft">
        <CardHeader>
          <CardTitle>Quick Patient Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input 
              placeholder="Search by name, UHID, or phone number..." 
              className="flex-1"
            />
            <Button variant="default">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}