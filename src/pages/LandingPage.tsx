import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Phone, Mail, MapPin, Clock, Shield, Users, Award, Heart, Stethoscope, Brain, Baby, Eye, Scissors } from "lucide-react";
import { Link } from "react-router-dom";
const LandingPage = () => {
  const specialties = [{
    name: "Cardiology",
    icon: Heart,
    description: "Heart & Cardiovascular Care"
  }, {
    name: "IVF & Fertility",
    icon: Baby,
    description: "Reproductive Medicine"
  }, {
    name: "Neurology",
    icon: Brain,
    description: "Brain & Nervous System"
  }, {
    name: "General Medicine",
    icon: Stethoscope,
    description: "Primary Healthcare"
  }, {
    name: "Ophthalmology",
    icon: Eye,
    description: "Eye Care & Vision"
  }, {
    name: "Surgery",
    icon: Scissors,
    description: "Advanced Surgical Procedures"
  }];
  const usps = [{
    icon: Shield,
    title: "Advanced Medical Technology",
    description: "State-of-the-art equipment and cutting-edge medical technology for accurate diagnosis and effective treatment."
  }, {
    icon: Users,
    title: "Expert Medical Team",
    description: "Highly qualified doctors and specialists with years of experience in their respective fields."
  }, {
    icon: Clock,
    title: "24/7 Emergency Care",
    description: "Round-the-clock emergency services with immediate medical attention when you need it most."
  }, {
    icon: Award,
    title: "Award-Winning Healthcare",
    description: "Recognized for excellence in patient care and medical innovation by leading healthcare organizations."
  }];
  const stats = [{
    number: "50,000+",
    label: "Patients Treated"
  }, {
    number: "100+",
    label: "Expert Doctors"
  }, {
    number: "25+",
    label: "Years of Excellence"
  }, {
    number: "15+",
    label: "Specialties"
  }];
  return <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src="/lovable-uploads/689a01a9-e013-440f-b950-fe3c34749598.png" alt="Jindal Hospital Logo" className="h-10 w-auto" />
              <div>
                <h1 className="text-xl font-bold text-primary">Jindal Hospital</h1>
                <p className="text-xs text-muted-foreground">Excellence in Healthcare</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
              <a href="#specialties" className="text-sm font-medium hover:text-primary transition-colors">Specialties</a>
              <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
            </nav>
            <div className="flex items-center space-x-2">
              <Link to="/login">
                <Button variant="outline" size="sm">Login</Button>
              </Link>
              <Link to="/book-appointment">
                <Button size="sm">Book Appointment</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  <span className="text-primary">Pioneers in IVF in Chandigarh Since 1989</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Experience world-class healthcare with our team of expert doctors, 
                  advanced medical technology, and compassionate care that puts you first.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-appointment">
                  <Button size="lg" className="text-lg px-8">
                    Book Appointment
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="text-lg px-8">
                  Emergency: +91 9582-499-479
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => <div key={index} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-primary">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>)}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8 lg:p-12">
                <img src="/lovable-uploads/df715cd3-34c5-4cbc-a973-a6c9f50f588a.png" alt="Medical Team" className="w-full h-auto rounded-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold">About Jindal IVF</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Pioneers in Assisted Reproductive Technology since 1989
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-primary">The Pioneers in IVF in Chandigarh</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your journey towards a new chapter in life starts with us. Welcome to a world of numerous possibilities at Jindal IVF.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">30+ Years of Excellence</h4>
                    <p className="text-sm text-muted-foreground">
                      Since 1989, we stand proudly as pioneers in Assisted Reproductive Technology (ART) and In Vitro Fertilization (IVF) in Northern India.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">First IVF in Chandigarh</h4>
                    <p className="text-sm text-muted-foreground">
                      IVF in Chandigarh was pioneered at this center in 1995, with the first IVF baby born in 1996. Currently, our success rate with IVF exceeds 50%.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">10,000+ Success Stories</h4>
                    <p className="text-sm text-muted-foreground">
                      To date, more than ten thousand babies have been born through various Assisted Reproductive Technology (ART) techniques at our center.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">Expert Team</h4>
                    <p className="text-sm text-muted-foreground">
                      We have assembled a team of 14 experienced IVF/infertility specialists and 3 embryologists with round-the-clock care.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6">
                <h4 className="text-xl font-bold mb-4">Accreditations & Recognition</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">ICMR</Badge>
                    <span className="text-sm">Indian Council of Medical Research</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">ISAR</Badge>
                    <span className="text-sm">Indian Society of Assisted Reproduction</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">FOGSI</Badge>
                    <span className="text-sm">Federation of Obstetrical and Gynecological Societies</span>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <h4 className="text-xl font-bold mb-4">Advanced Technologies</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>ICSI</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Vitrification</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>PGT Techniques</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Embryo Freezing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Assisted Hatching</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Blastocyst Culture</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-4">Founded by Dr. Umesh Jindal</h4>
              <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                After extensive training in both India and the United States, Dr. Umesh Jindal established the Gynae and Fertility research centre in December 1989. 
                Our commitment is to provide patient-friendly, quality care with cutting-edge technology and a dedicated staff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section id="specialties" className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold">Our Medical Specialties</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive healthcare services across multiple specialties with expert medical professionals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((specialty, index) => <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <specialty.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{specialty.name}</h3>
                  <p className="text-muted-foreground">{specialty.description}</p>
                  <Link to="/book-appointment">
                    <Button variant="ghost" size="sm" className="group-hover:text-primary">
                      Book Appointment
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* USPs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold">Why Choose Jindal Hospital?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our commitment to excellence sets us apart in delivering exceptional healthcare services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {usps.map((usp, index) => <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <usp.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{usp.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{usp.description}</p>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get in Touch</h2>
                <p className="text-xl text-muted-foreground">
                  We're here to provide you with the best healthcare services. Contact us for appointments or emergency care.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Emergency Hotline</h4>
                    <p className="text-muted-foreground">+91 9582-499-479</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-muted-foreground">info@ivfchandigarh.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Location</h4>
                    <p className="text-muted-foreground">SCO 21, Sector 20-D, Old Cloth Market Dakshin Margm Chandigarh</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Operating Hours</h4>
                    <p className="text-muted-foreground">24/7 Emergency | OPD: 9 AM - 6 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-0 overflow-hidden">
                <div className="h-96 w-full">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.8421743927395!2d76.773425!3d30.718911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed0a4e4a7f45%3A0x9456e8c8b8b8b8b8!2sSCO%2021%2C%20Sector%2020-D%2C%20Chandigarh!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin" width="100%" height="100%" style={{
                  border: 0
                }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Jindal Hospital Location" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/20 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <img src="/lovable-uploads/689a01a9-e013-440f-b950-fe3c34749598.png" alt="Jindal Hospital Logo" className="h-8 w-auto" />
              <h3 className="text-xl font-bold text-primary">Jindal Hospital</h3>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Committed to providing exceptional healthcare services with compassion, innovation, and excellence. 
              Your health and well-being are our top priorities.
            </p>
            <div className="flex justify-center space-x-6 pt-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Careers</a>
            </div>
            <div className="border-t pt-6 mt-6">
              <p className="text-sm text-muted-foreground">
                © 2024 Jindal Hospital. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>;
};
export default LandingPage;