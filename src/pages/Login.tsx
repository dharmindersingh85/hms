import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { demoCredentials } from '@/lib/mockData';
import { Heart, Building2, Shield, Users, Hospital, Calendar, FileText, ChevronLeft } from 'lucide-react';

export function Login() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [userType, setUserType] = useState<'hospital' | 'patient' | null>(null);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = await login(formData.email, formData.password);
    if (!success) {
      setError('Invalid email or password. Please try again.');
    }
  };

  const handleDemoLogin = (email: string, password: string) => {
    setFormData({ email, password });
    setError('');
  };

  const handlePatientPortalClick = () => {
    // Redirect to landing page for patient portal
    navigate('/');
  };

  const handleBackToSelection = () => {
    setUserType(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding */}
        <div className="hidden md:block space-y-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-primary">Hospital ERP</h1>
                <p className="text-muted-foreground">Multi-Tenant Management System</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-lg bg-card border">
              <Building2 className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Multi-Branch</h3>
              <p className="text-sm text-muted-foreground">Manage multiple hospital locations</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-card border">
              <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Secure</h3>
              <p className="text-sm text-muted-foreground">Role-based access control</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-card border">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Multi-Tenant</h3>
              <p className="text-sm text-muted-foreground">Isolated hospital instances</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-card border">
              <Heart className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Patient Care</h3>
              <p className="text-sm text-muted-foreground">Comprehensive healthcare</p>
            </div>
          </div>
        </div>

        {/* Right Side - User Type Selection or Login Form */}
        <div className="w-full max-w-md mx-auto">
          {!userType ? (
            // User Type Selection
            <Card className="shadow-brand">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Welcome</CardTitle>
                <CardDescription>
                  Please select how you'd like to access the system
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup 
                  value={userType || ''} 
                  onValueChange={(value) => setUserType(value as 'hospital' | 'patient')}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-3 p-4 rounded-lg border cursor-pointer hover:bg-accent" onClick={() => setUserType('hospital')}>
                    <RadioGroupItem value="hospital" id="hospital" />
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Hospital className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <Label htmlFor="hospital" className="text-base font-medium cursor-pointer">
                          Hospital ERP
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Staff login for hospital management
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 rounded-lg border cursor-pointer hover:bg-accent" onClick={handlePatientPortalClick}>
                    <RadioGroupItem value="patient" id="patient" />
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <Label htmlFor="patient" className="text-base font-medium cursor-pointer">
                          Patient Portal
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Access appointments, reports & more
                        </p>
                      </div>
                    </div>
                  </div>
                </RadioGroup>

                <div className="pt-2">
                  <p className="text-xs text-center text-muted-foreground mb-3">
                    Patient portal features:
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="flex flex-col items-center space-y-1">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-xs text-muted-foreground">Appointments</span>
                    </div>
                    <div className="flex flex-col items-center space-y-1">
                      <FileText className="h-4 w-4 text-primary" />
                      <span className="text-xs text-muted-foreground">Reports</span>
                    </div>
                    <div className="flex flex-col items-center space-y-1">
                      <Heart className="h-4 w-4 text-primary" />
                      <span className="text-xs text-muted-foreground">Health Records</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            // Hospital ERP Login Form
            <Card className="shadow-brand">
              <CardHeader className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleBackToSelection}
                    className="absolute left-4"
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back
                  </Button>
                </div>
                <CardTitle className="text-2xl">Hospital ERP Login</CardTitle>
                <CardDescription>
                  Sign in to your hospital management system
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>

                <Separator />

                <div className="space-y-3">
                  <p className="text-sm text-center text-muted-foreground font-medium">
                    Demo Accounts
                  </p>
                  <div className="grid gap-2">
                    {demoCredentials.map((cred, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="w-full justify-start text-left"
                        onClick={() => handleDemoLogin(cred.email, cred.password)}
                      >
                        <div className="flex-1">
                          <div className="font-medium">{cred.name}</div>
                          <div className="text-xs text-muted-foreground">{cred.email}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>

              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}