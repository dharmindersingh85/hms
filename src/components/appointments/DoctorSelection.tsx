import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { 
  Star, 
  Clock, 
  MapPin, 
  Search, 
  Filter,
  Calendar,
  Award,
  GraduationCap
} from "lucide-react";

const specialties = [
  "All Specialties",
  "Fertility Specialist",
  "IVF Specialist", 
  "Reproductive Endocrinology",
  "Gynecology",
  "Andrology"
];

const mockDoctors = [
  {
    id: 1,
    name: "Dr. Anjali Smith",
    specialty: "Fertility Specialist",
    designation: "Director & Head",
    experience: "15+ years",
    rating: 4.9,
    reviews: 287,
    qualifications: ["MBBS", "MD", "DNB"],
    nextAvailable: "Today, 2:00 PM",
    consultationFee: 1500,
    location: "Main Branch",
    specializations: ["IVF", "ICSI", "Fertility Preservation"],
    image: null
  },
  {
    id: 2,
    name: "Dr. Rajesh Patel",
    specialty: "IVF Specialist",
    designation: "Senior Consultant",
    experience: "12+ years",
    rating: 4.8,
    reviews: 198,
    qualifications: ["MBBS", "MS", "Fellowship"],
    nextAvailable: "Tomorrow, 10:00 AM",
    consultationFee: 1200,
    location: "Branch 1",
    specializations: ["Male Infertility", "IVF", "Laparoscopy"],
    image: null
  },
  {
    id: 3,
    name: "Dr. Priya Kumar",
    specialty: "Reproductive Endocrinology",
    designation: "Consultant",
    experience: "8+ years",
    rating: 4.9,
    reviews: 156,
    qualifications: ["MBBS", "MD", "DRM"],
    nextAvailable: "Today, 4:30 PM",
    consultationFee: 1000,
    location: "Main Branch",
    specializations: ["PCOS", "Hormonal Disorders", "Egg Freezing"],
    image: null
  },
  {
    id: 4,
    name: "Dr. Amit Sharma",
    specialty: "Andrology",
    designation: "Consultant",
    experience: "10+ years",
    rating: 4.7,
    reviews: 134,
    qualifications: ["MBBS", "MS", "MCh"],
    nextAvailable: "Today, 6:00 PM",
    consultationFee: 1100,
    location: "Branch 2",
    specializations: ["Male Fertility", "Varicocele", "Azoospermia"],
    image: null
  }
];

interface DoctorSelectionProps {
  onDoctorSelect: (doctor: any) => void;
}

export function DoctorSelection({ onDoctorSelect }: DoctorSelectionProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState(mockDoctors);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterDoctors(term, selectedSpecialty);
  };

  const handleSpecialtyChange = (specialty: string) => {
    setSelectedSpecialty(specialty);
    filterDoctors(searchTerm, specialty);
  };

  const filterDoctors = (search: string, specialty: string) => {
    let filtered = mockDoctors;
    
    if (specialty !== "All Specialties") {
      filtered = filtered.filter(doctor => doctor.specialty === specialty);
    }
    
    if (search) {
      filtered = filtered.filter(doctor => 
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specializations.some(spec => spec.toLowerCase().includes(search.toLowerCase()))
      );
    }
    
    setFilteredDoctors(filtered);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Select a Doctor</h2>
        <p className="text-muted-foreground">Choose from our team of experienced specialists</p>
      </div>

      {/* Filters */}
      <Card className="border-border shadow-soft">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search doctors by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedSpecialty} onValueChange={handleSpecialtyChange}>
              <SelectTrigger className="w-full md:w-64">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="border-border shadow-soft hover:shadow-medical transition-shadow cursor-pointer">
            <CardContent className="p-6">
              {/* Doctor Header */}
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    {doctor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground">{doctor.name}</h3>
                  <p className="text-medical font-medium">{doctor.specialty}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {doctor.designation}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {doctor.experience}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-semibold">{doctor.rating}</span>
                    <span className="text-muted-foreground text-sm">({doctor.reviews})</span>
                  </div>
                  <div className="text-sm font-medium text-foreground">₹{doctor.consultationFee}</div>
                </div>
              </div>

              {/* Qualifications */}
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
                <div className="flex gap-1">
                  {doctor.qualifications.map((qual, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {qual}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Specializations */}
              <div className="mb-4">
                <div className="text-sm font-medium text-foreground mb-2">Specializations:</div>
                <div className="flex flex-wrap gap-1">
                  {doctor.specializations.map((spec, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Availability & Location */}
              <div className="flex items-center justify-between mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-success" />
                  <span className="text-success font-medium">{doctor.nextAvailable}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{doctor.location}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="default" 
                  className="flex-1"
                  onClick={() => onDoctorSelect(doctor)}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Appointment
                </Button>
                <Button variant="outline" size="sm">
                  View Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <Card className="border-border shadow-soft">
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No doctors found</h3>
              <p>Try adjusting your search criteria or specialty filter.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}