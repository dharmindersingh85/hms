import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin, Star, Heart, Baby, Brain, Stethoscope, Eye, Scissors } from "lucide-react";
import { Link } from "react-router-dom";
import { realSpecialties, realDoctors, getFilteredDoctors, getSpecialtyNames } from "@/lib/realDoctorData";

// Mock time slots
const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", 
  "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
];

// Purpose options
const purposeOptions = [
  "Consultation",
  "Follow-up",
  "Surgery",
  "Emergency",
  "Routine Check-up",
  "Lab Reports Review",
  "Second Opinion"
];

export function BookAppointment() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [patientDetails, setPatientDetails] = useState({
    name: '',
    dob: '',
    gender: '',
    email: '',
    mobile: '',
    alternateMobile: '',
    country: '',
    state: '',
    city: '',
    purpose: ''
  });

  const handleSpecialtySelect = (specialty) => {
    setSelectedSpecialty(specialty);
    setCurrentStep(2);
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentStep(3);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const handlePatientDetailsSubmit = () => {
    // Validate form fields
    const requiredFields = ['name', 'dob', 'gender', 'email', 'mobile', 'country', 'state', 'city', 'purpose'];
    const isValid = requiredFields.every(field => patientDetails[field].trim() !== '');
    
    if (isValid) {
      setCurrentStep(5);
    } else {
      alert('Please fill all required fields');
    }
  };

  const handlePatientDetailChange = (field, value) => {
    setPatientDetails(prev => ({ ...prev, [field]: value }));
  };

  const handleProceedToPatientDetails = () => {
    setCurrentStep(4);
  };

  const handleBookAppointment = () => {
    // Final booking logic here
    alert('Appointment booked successfully!');
  };

  const getNext7Days = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const renderSpecialtySelection = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Choose Your Medical Specialty</h1>
        <p className="text-muted-foreground">Select the department you need to consult</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {realSpecialties.map((specialty) => {
          const IconComponent = specialty.name === "IVF & Fertility" ? Baby :
                               specialty.name === "Surgery" ? Scissors :
                               specialty.name === "Pediatrics & Neonatology" ? Stethoscope :
                               specialty.name === "Urology" ? Heart :
                               specialty.name === "Obstetrics & Gynecology" ? Heart :
                               Brain;
          
          return (
            <Card 
              key={specialty.id} 
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              onClick={() => handleSpecialtySelect(specialty)}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <IconComponent className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{specialty.name}</h3>
                <p className="text-muted-foreground">{specialty.description}</p>
                <Badge variant="secondary">{specialty.doctorCount} Doctors Available</Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderDoctorSelection = () => {
    const filteredDoctors = getFilteredDoctors(searchTerm, selectedSpecialty?.name || "All Specialties");
    
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => setCurrentStep(1)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Specialties
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{selectedSpecialty?.name} Doctors</h1>
            <p className="text-muted-foreground">Choose your preferred doctor</p>
          </div>
        </div>
        
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search doctors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="grid gap-6">
          {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="w-32 h-32 mx-auto lg:mx-0 flex-shrink-0">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name}
                    className="w-full h-full rounded-lg object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/lovable-uploads/df715cd3-34c5-4cbc-a973-a6c9f50f588a.png";
                    }}
                  />
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{doctor.name}</h3>
                      <p className="text-primary font-medium">{doctor.designation}</p>
                      <p className="text-muted-foreground">{doctor.experience} years experience</p>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{doctor.rating}</span>
                        <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
                      </div>
                      <p className="text-2xl font-bold text-primary">₹{doctor.consultationFee}</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Qualifications</h4>
                      <div className="flex flex-wrap gap-1">
                        {doctor.qualifications.map((qual, index) => (
                          <Badge key={index} variant="outline">{qual}</Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Specializations</h4>
                      <div className="flex flex-wrap gap-1">
                        {doctor.specializations.map((spec, index) => (
                          <Badge key={index} variant="secondary">{spec}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{doctor.nextAvailable}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{doctor.location}</span>
                      </div>
                    </div>
                    
                    <Button onClick={() => handleDoctorSelect(doctor)}>
                      Book Appointment
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No doctors found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

  const renderTimeSlotSelection = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => setCurrentStep(2)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Doctors
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Select Date & Time</h1>
          <p className="text-muted-foreground">Choose your preferred appointment slot</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Doctor Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Appointment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <img 
                src={selectedDoctor?.image} 
                alt={selectedDoctor?.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-semibold">{selectedDoctor?.name}</h3>
                <p className="text-muted-foreground">{selectedDoctor?.designation}</p>
                <p className="text-primary font-medium">₹{selectedDoctor?.consultationFee}</p>
              </div>
            </div>
            
            {selectedDate && (
              <div className="border-t pt-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="font-medium">Date: {formatDate(selectedDate)}</span>
                </div>
                {selectedSlot && (
                  <div className="flex items-center space-x-2 mt-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="font-medium">Time: {selectedSlot}</span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Date & Time Selection */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select Date</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {getNext7Days().map((date, index) => (
                  <Button
                    key={index}
                    variant={selectedDate?.toDateString() === date.toDateString() ? "default" : "outline"}
                    className="h-16 flex flex-col"
                    onClick={() => handleDateSelect(date)}
                  >
                    <span className="text-xs">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <span className="font-bold">{date.getDate()}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {selectedDate && (
            <Card>
              <CardHeader>
                <CardTitle>Available Time Slots</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((slot, index) => (
                    <Button
                      key={index}
                      variant={selectedSlot === slot ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleSlotSelect(slot)}
                    >
                      {slot}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {selectedDate && selectedSlot && (
            <Button className="w-full" size="lg" onClick={handleProceedToPatientDetails}>
              Continue to Patient Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );

  const renderPatientDetailsForm = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => setCurrentStep(3)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Time Selection
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Patient Details</h1>
          <p className="text-muted-foreground">Please provide your information to complete the booking</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Appointment Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Appointment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <img 
                src={selectedDoctor?.image} 
                alt={selectedDoctor?.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-semibold">{selectedDoctor?.name}</h3>
                <p className="text-muted-foreground">{selectedDoctor?.designation}</p>
                <p className="text-primary font-medium">₹{selectedDoctor?.consultationFee}</p>
              </div>
            </div>
            
            <div className="border-t pt-4 space-y-2">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="font-medium">Date: {formatDate(selectedDate)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-medium">Time: {selectedSlot}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Patient Details Form */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Patient Name *</Label>
                <Input 
                  id="name"
                  value={patientDetails.name}
                  onChange={(e) => handlePatientDetailChange('name', e.target.value)}
                  placeholder="Enter full name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth *</Label>
                <Input 
                  id="dob"
                  type="date"
                  value={patientDetails.dob}
                  onChange={(e) => handlePatientDetailChange('dob', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Gender *</Label>
              <RadioGroup 
                value={patientDetails.gender} 
                onValueChange={(value) => handlePatientDetailChange('gender', value)}
                className="flex flex-row space-x-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other">Other</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input 
                  id="email"
                  type="email"
                  value={patientDetails.email}
                  onChange={(e) => handlePatientDetailChange('email', e.target.value)}
                  placeholder="Enter email address"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number *</Label>
                <Input 
                  id="mobile"
                  value={patientDetails.mobile}
                  onChange={(e) => handlePatientDetailChange('mobile', e.target.value)}
                  placeholder="Enter mobile number"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alternateMobile">Alternate Mobile</Label>
              <Input 
                id="alternateMobile"
                value={patientDetails.alternateMobile}
                onChange={(e) => handlePatientDetailChange('alternateMobile', e.target.value)}
                placeholder="Enter alternate mobile (optional)"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="country">Country *</Label>
                <Input 
                  id="country"
                  value={patientDetails.country}
                  onChange={(e) => handlePatientDetailChange('country', e.target.value)}
                  placeholder="Enter country"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Input 
                  id="state"
                  value={patientDetails.state}
                  onChange={(e) => handlePatientDetailChange('state', e.target.value)}
                  placeholder="Enter state"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input 
                  id="city"
                  value={patientDetails.city}
                  onChange={(e) => handlePatientDetailChange('city', e.target.value)}
                  placeholder="Enter city"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="purpose">Purpose of Visit *</Label>
              <Select value={patientDetails.purpose} onValueChange={(value) => handlePatientDetailChange('purpose', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select purpose of visit" />
                </SelectTrigger>
                <SelectContent>
                  {purposeOptions.map((purpose) => (
                    <SelectItem key={purpose} value={purpose}>{purpose}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full" size="lg" onClick={handlePatientDetailsSubmit}>
              Proceed to Payment
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderPaymentPage = () => (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Complete Your Booking</h1>
        <p className="text-muted-foreground">Review your appointment details and proceed with payment</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appointment Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4 p-4 bg-secondary/10 rounded-lg">
            <img 
              src={selectedDoctor?.image} 
              alt={selectedDoctor?.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold">{selectedDoctor?.name}</h3>
              <p className="text-muted-foreground">{selectedDoctor?.designation}</p>
              <p className="text-primary font-medium">{selectedSpecialty?.name}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-primary" />
              <span>Date: {selectedDate && formatDate(selectedDate)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-primary" />
              <span>Time: {selectedSlot}</span>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Consultation Fee:</span>
              <span className="text-2xl font-bold text-primary">₹{selectedDoctor?.consultationFee}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-secondary/10 rounded-lg">
              <h4 className="font-semibold mb-2">Patient Details</h4>
              <div className="grid md:grid-cols-2 gap-2 text-sm">
                <span>Name: {patientDetails.name}</span>
                <span>Email: {patientDetails.email}</span>
                <span>Mobile: {patientDetails.mobile}</span>
                <span>Purpose: {patientDetails.purpose}</span>
              </div>
            </div>
            
            <Button className="w-full" size="lg" onClick={handleBookAppointment}>
              Pay ₹{selectedDoctor?.consultationFee} & Book Appointment
            </Button>
            <Button variant="outline" className="w-full" onClick={() => setCurrentStep(4)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Patient Details
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="/lovable-uploads/689a01a9-e013-440f-b950-fe3c34749598.png" 
                alt="Jindal Hospital Logo" 
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold text-primary">Jindal Hospital</h1>
                <p className="text-xs text-muted-foreground">Excellence in Healthcare</p>
              </div>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <span className={currentStep >= 1 ? "text-primary font-medium" : ""}>1. Specialty</span>
                <ArrowRight className="h-3 w-3" />
                <span className={currentStep >= 2 ? "text-primary font-medium" : ""}>2. Doctor</span>
                <ArrowRight className="h-3 w-3" />
                <span className={currentStep >= 3 ? "text-primary font-medium" : ""}>3. Date & Time</span>
                <ArrowRight className="h-3 w-3" />
                <span className={currentStep >= 4 ? "text-primary font-medium" : ""}>4. Patient Details</span>
                <ArrowRight className="h-3 w-3" />
                <span className={currentStep >= 5 ? "text-primary font-medium" : ""}>5. Payment</span>
              </div>
              
              <Link to="/">
                <Button variant="outline" size="sm">Back to Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentStep === 1 && renderSpecialtySelection()}
        {currentStep === 2 && renderDoctorSelection()}
        {currentStep === 3 && renderTimeSlotSelection()}
        {currentStep === 4 && renderPatientDetailsForm()}
        {currentStep === 5 && renderPaymentPage()}
      </main>
    </div>
  );
}