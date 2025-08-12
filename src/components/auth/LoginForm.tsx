import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eye, EyeOff, Building, Users, Stethoscope } from "lucide-react";
import jindalLogo from "@/assets/jindal-logo.png";

interface LoginFormProps {
  onLogin: (userType: "staff" | "patient") => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [staffForm, setStaffForm] = useState({
    building: "",
    userId: "",
    password: ""
  });
  const [patientForm, setPatientForm] = useState({
    uhidOrPhone: "",
    password: ""
  });

  const handleStaffLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would validate credentials
    onLogin("staff");
  };

  const handlePatientLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would validate credentials
    onLogin("patient");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-medical/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-medical border-border">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src={jindalLogo} alt="Jindal IVF" className="h-16 w-auto" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-foreground">Welcome to Jindal IVF</CardTitle>
            <p className="text-muted-foreground mt-2">Please sign in to your account</p>
          </div>
        </CardHeader>
        
        <CardContent>
          <Tabs defaultValue="patient" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="patient" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Patient
              </TabsTrigger>
              <TabsTrigger value="staff" className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4" />
                Staff
              </TabsTrigger>
            </TabsList>

            {/* Patient Login */}
            <TabsContent value="patient">
              <form onSubmit={handlePatientLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="uhidOrPhone">UHID or Phone Number</Label>
                  <Input
                    id="uhidOrPhone"
                    type="text"
                    placeholder="Enter your UHID or phone number"
                    value={patientForm.uhidOrPhone}
                    onChange={(e) => setPatientForm(prev => ({ ...prev, uhidOrPhone: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="patient-password">Password</Label>
                  <div className="relative">
                    <Input
                      id="patient-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={patientForm.password}
                      onChange={(e) => setPatientForm(prev => ({ ...prev, password: e.target.value }))}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <Button type="submit" className="w-full" variant="default">
                  Sign In as Patient
                </Button>
                
                <div className="text-center text-sm">
                  <Button variant="link" className="text-primary">
                    Forgot your password?
                  </Button>
                </div>
              </form>
            </TabsContent>

            {/* Staff Login */}
            <TabsContent value="staff">
              <form onSubmit={handleStaffLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="building">Building/Branch</Label>
                  <Select value={staffForm.building} onValueChange={(value) => setStaffForm(prev => ({ ...prev, building: value }))}>
                    <SelectTrigger>
                      <Building className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Select building/branch" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover">
                      <SelectItem value="main">Main Branch - Sector 44</SelectItem>
                      <SelectItem value="branch1">Branch 1 - Sector 21</SelectItem>
                      <SelectItem value="branch2">Branch 2 - Golf Course Road</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="userId">User ID</Label>
                  <Input
                    id="userId"
                    type="text"
                    placeholder="Enter your user ID"
                    value={staffForm.userId}
                    onChange={(e) => setStaffForm(prev => ({ ...prev, userId: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="staff-password">Password</Label>
                  <div className="relative">
                    <Input
                      id="staff-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={staffForm.password}
                      onChange={(e) => setStaffForm(prev => ({ ...prev, password: e.target.value }))}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <Button type="submit" className="w-full" variant="default">
                  Sign In as Staff
                </Button>
                
                <div className="text-center text-sm">
                  <Button variant="link" className="text-primary">
                    Need help signing in?
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}