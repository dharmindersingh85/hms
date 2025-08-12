import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Building, MapPin, Plus, Edit, Trash2, Upload, ArrowLeft, Home } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

// Company interfaces and data
interface Company {
  id: string;
  name: string;
  registrationNumber: string;
  gstNumber: string;
  panNumber: string;
  phone: string;
  email: string;
  website: string;
  logo?: string;
  isActive: boolean;
}
const sampleCompanies: Company[] = [{
  id: "1",
  name: "Jindal IVF Centre",
  registrationNumber: "CIN12345678901234",
  gstNumber: "12ABCDE1234F1Z5",
  panNumber: "ABCDE1234F",
  phone: "+91-11-12345678",
  email: "info@jindalivf.com",
  website: "www.jindalivf.com",
  isActive: true
}];

// Building interfaces and data
interface Building {
  id: string;
  branchId: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isActive: boolean;
}
const sampleBuildings: Building[] = [{
  id: "1",
  branchId: "1",
  name: "Main Medical Building",
  code: "MMB001",
  address: "Floor 1-3, Main Medical Plaza",
  city: "Delhi",
  state: "Delhi",
  pincode: "110001",
  isActive: true
}, {
  id: "2",
  branchId: "1",
  name: "Administrative Block",
  code: "ADM001",
  address: "Floor 4-5, Main Medical Plaza",
  city: "Delhi",
  state: "Delhi",
  pincode: "110001",
  isActive: true
}, {
  id: "3",
  branchId: "2",
  name: "Satellite Building A",
  code: "SBA001",
  address: "Building A, Satellite Complex",
  city: "Gurgaon",
  state: "Haryana",
  pincode: "122001",
  isActive: true
}];

// Branch interfaces and data
interface Branch {
  id: string;
  name: string;
  code: string;
  companyId: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  isActive: boolean;
}
const sampleBranches: Branch[] = [{
  id: "1",
  name: "Jindal IVF Main Branch",
  code: "JIM001",
  companyId: "1",
  address: "123 Medical Plaza, Health Sector",
  city: "Delhi",
  state: "Delhi",
  pincode: "110001",
  phone: "+91-11-12345678",
  email: "main@jindalivf.com",
  isActive: true
}, {
  id: "2",
  name: "Jindal IVF Satellite Centre",
  code: "JIS001",
  companyId: "1",
  address: "125 Medical Plaza, Health Sector",
  city: "Gurgaon",
  state: "Haryana",
  pincode: "122001",
  phone: "+91-124-1234567",
  email: "satellite@jindalivf.com",
  isActive: true
}];
export function OrganizationMaster() {
  // Company state
  const [companies, setCompanies] = useState<Company[]>(sampleCompanies);
  const [isCompanyDialogOpen, setIsCompanyDialogOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [companyFormData, setCompanyFormData] = useState<Partial<Company>>({});

  // Building state
  const [buildings, setBuildings] = useState<Building[]>(sampleBuildings);
  const [isBuildingDialogOpen, setIsBuildingDialogOpen] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState<Building | null>(null);
  const [buildingFormData, setBuildingFormData] = useState<Partial<Building>>({});

  // Branch state
  const [branches, setBranches] = useState<Branch[]>(sampleBranches);
  const [isBranchDialogOpen, setIsBranchDialogOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const [branchFormData, setBranchFormData] = useState<Partial<Branch>>({});

  // Company handlers
  const handleCompanyEdit = (company: Company) => {
    setEditingCompany(company);
    setCompanyFormData(company);
    setIsCompanyDialogOpen(true);
  };
  const handleCompanyAdd = () => {
    setEditingCompany(null);
    setCompanyFormData({});
    setIsCompanyDialogOpen(true);
  };
  const handleCompanySave = () => {
    if (editingCompany) {
      setCompanies(companies.map(c => c.id === editingCompany.id ? {
        ...editingCompany,
        ...companyFormData
      } : c));
    } else {
      const newCompany: Company = {
        id: Date.now().toString(),
        name: "",
        registrationNumber: "",
        gstNumber: "",
        panNumber: "",
        phone: "",
        email: "",
        website: "",
        isActive: true,
        ...companyFormData
      };
      setCompanies([...companies, newCompany]);
    }
    setIsCompanyDialogOpen(false);
  };
  const handleCompanyDelete = (id: string) => {
    setCompanies(companies.filter(c => c.id !== id));
  };

  // Building handlers
  const handleBuildingEdit = (building: Building) => {
    setEditingBuilding(building);
    setBuildingFormData(building);
    setIsBuildingDialogOpen(true);
  };
  const handleBuildingAdd = () => {
    setEditingBuilding(null);
    setBuildingFormData({});
    setIsBuildingDialogOpen(true);
  };
  const handleBuildingSave = () => {
    if (editingBuilding) {
      setBuildings(buildings.map(b => b.id === editingBuilding.id ? {
        ...editingBuilding,
        ...buildingFormData
      } : b));
    } else {
      // Auto-generate building code if not provided
      const autoCode = `BLD${Date.now().toString().slice(-6)}`;
      const newBuilding: Building = {
        id: Date.now().toString(),
        branchId: "",
        name: "",
        code: autoCode,
        address: "",
        city: "",
        state: "",
        pincode: "",
        isActive: true,
        ...buildingFormData
      };
      setBuildings([...buildings, newBuilding]);
    }
    setIsBuildingDialogOpen(false);
  };
  const handleBuildingDelete = (id: string) => {
    setBuildings(buildings.filter(b => b.id !== id));
  };

  // Branch handlers
  const handleBranchEdit = (branch: Branch) => {
    setEditingBranch(branch);
    setBranchFormData(branch);
    setIsBranchDialogOpen(true);
  };
  const handleBranchAdd = () => {
    setEditingBranch(null);
    setBranchFormData({
      isActive: true
    });
    setIsBranchDialogOpen(true);
  };
  const handleBranchSave = () => {
    if (editingBranch) {
      setBranches(branches.map(b => b.id === editingBranch.id ? {
        ...editingBranch,
        ...branchFormData
      } : b));
    } else {
      const newBranch: Branch = {
        id: Date.now().toString(),
        name: "",
        code: "",
        companyId: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        phone: "",
        email: "",
        isActive: true,
        ...branchFormData
      };
      setBranches([...branches, newBranch]);
    }
    setIsBranchDialogOpen(false);
  };
  const handleBranchDelete = (id: string) => {
    setBranches(branches.filter(b => b.id !== id));
  };
  return <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary flex items-center space-x-1">
          <Home className="h-4 w-4" />
          <span>Dashboard</span>
        </Link>
        <span>/</span>
        <Link to="/settings" className="hover:text-primary flex items-center space-x-1">
          <span>Settings</span>
        </Link>
        <span>/</span>
        <span className="text-foreground">Organization Master</span>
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
        <div className="flex items-center space-x-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Organization Master</h1>
            <p>Manage company, building, and branch information</p>
          </div>
        </div>
      </div>

      {/* Tabs for different masters */}
      <Tabs defaultValue="company" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="company" className="flex items-center space-x-2">
            <Building2 className="h-4 w-4" />
            <span>Company</span>
          </TabsTrigger>
          <TabsTrigger value="branch" className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>Branch</span>
          </TabsTrigger>
          <TabsTrigger value="building" className="flex items-center space-x-2">
            <Building className="h-4 w-4" />
            <span>Building</span>
          </TabsTrigger>
        </TabsList>

        {/* Company Tab */}
        <TabsContent value="company" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Company Management</h2>
              <p className="text-muted-foreground">Manage company information and details</p>
            </div>
            <Dialog open={isCompanyDialogOpen} onOpenChange={setIsCompanyDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleCompanyAdd} className="flex items-center space-x-2 text-white" style={{ backgroundColor: '#912D8E' }}>
                  <Plus className="h-4 w-4" />
                  <span>Add Company</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingCompany ? "Edit Company" : "Add New Company"}
                  </DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="company-name">Company Name *</Label>
                      <Input id="company-name" value={companyFormData.name || ""} onChange={e => setCompanyFormData({
                      ...companyFormData,
                      name: e.target.value
                    })} placeholder="Enter company name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="registration-number">Registration Number *</Label>
                      <Input id="registration-number" value={companyFormData.registrationNumber || ""} onChange={e => setCompanyFormData({
                      ...companyFormData,
                      registrationNumber: e.target.value
                    })} placeholder="CIN/Registration number" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="gst-number">GST Number</Label>
                      <Input id="gst-number" value={companyFormData.gstNumber || ""} onChange={e => setCompanyFormData({
                      ...companyFormData,
                      gstNumber: e.target.value
                    })} placeholder="GST registration number" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pan-number">PAN Number</Label>
                      <Input id="pan-number" value={companyFormData.panNumber || ""} onChange={e => setCompanyFormData({
                      ...companyFormData,
                      panNumber: e.target.value
                    })} placeholder="PAN number" />
                    </div>
                  </div>


                  <div className="space-y-2">
                    <Label htmlFor="company-website">Website</Label>
                    <Input id="company-website" value={companyFormData.website || ""} onChange={e => setCompanyFormData({
                    ...companyFormData,
                    website: e.target.value
                  })} placeholder="Company website" />
                  </div>

                  <div className="space-y-2">
                    <Label>Company Logo</Label>
                    <div className="flex items-center space-x-4">
                      <Button variant="outline" className="flex items-center space-x-2">
                        <Upload className="h-4 w-4" />
                        <span>Upload Logo</span>
                      </Button>
                      <span className="text-sm text-muted-foreground">
                        Recommended: 200x80px, PNG/JPG format
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsCompanyDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCompanySave}>
                      {editingCompany ? "Update" : "Create"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Registered Companies</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company Name</TableHead>
                    <TableHead>Registration No.</TableHead>
                    <TableHead>GST Number</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companies.map(company => <TableRow key={company.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{company.name}</div>
                          <div className="text-sm text-muted-foreground">{company.website}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {company.registrationNumber}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {company.gstNumber}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>Head Office</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{company.phone}</div>
                          <div className="text-muted-foreground">{company.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={company.isActive ? "default" : "secondary"}
                               className={company.isActive ? 'text-white' : ''}
                               style={company.isActive ? { backgroundColor: '#912D8E' } : {}}>
                          {company.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline" onClick={() => handleCompanyEdit(company)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleCompanyDelete(company.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Building Tab */}
        <TabsContent value="building" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Building Management</h2>
              <p className="text-muted-foreground">Manage building information and facilities</p>
            </div>
            <Dialog open={isBuildingDialogOpen} onOpenChange={setIsBuildingDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleBuildingAdd} className="flex items-center space-x-2 text-white" style={{ backgroundColor: '#912D8E' }}>
                  <Plus className="h-4 w-4" />
                  <span>Add Building</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingBuilding ? "Edit Building" : "Add New Building"}
                  </DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="building-name">Building Name *</Label>
                    <Input id="building-name" value={buildingFormData.name || ""} onChange={e => setBuildingFormData({
                    ...buildingFormData,
                    name: e.target.value
                  })} placeholder="Enter building name" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="building-address">Address *</Label>
                    <Textarea id="building-address" value={buildingFormData.address || ""} onChange={e => setBuildingFormData({
                    ...buildingFormData,
                    address: e.target.value
                  })} placeholder="Complete address" rows={3} />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="building-city">City *</Label>
                      <Input id="building-city" value={buildingFormData.city || ""} onChange={e => setBuildingFormData({
                      ...buildingFormData,
                      city: e.target.value
                    })} placeholder="City" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="building-state">State *</Label>
                      <Input id="building-state" value={buildingFormData.state || ""} onChange={e => setBuildingFormData({
                      ...buildingFormData,
                      state: e.target.value
                    })} placeholder="State" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="building-pincode">Pincode *</Label>
                      <Input id="building-pincode" value={buildingFormData.pincode || ""} onChange={e => setBuildingFormData({
                      ...buildingFormData,
                      pincode: e.target.value
                    })} placeholder="Pincode" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="building-branch">Branch *</Label>
                    <Select value={buildingFormData.branchId || ""} onValueChange={value => setBuildingFormData({
                    ...buildingFormData,
                    branchId: value
                  })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select branch" />
                      </SelectTrigger>
                      <SelectContent>
                        {branches.map(branch => <SelectItem key={branch.id} value={branch.id}>
                            {branch.name}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsBuildingDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleBuildingSave}>
                      {editingBuilding ? "Update" : "Create"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Buildings List</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Building Details</TableHead>
                    <TableHead>Branch</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {buildings.map(building => <TableRow key={building.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{building.name}</div>
                          <div className="text-sm text-muted-foreground font-mono">
                            {building.code}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{branches.find(b => b.id === building.branchId)?.name || 'Unknown Branch'}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{building.address}</div>
                          <div className="text-muted-foreground">{building.city}, {building.state} - {building.pincode}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={building.isActive ? "default" : "secondary"}
                               className={building.isActive ? 'text-white' : ''}
                               style={building.isActive ? { backgroundColor: '#912D8E' } : {}}>
                          {building.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline" onClick={() => handleBuildingEdit(building)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleBuildingDelete(building.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branch Tab */}
        <TabsContent value="branch" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Branch Management</h2>
              <p className="text-muted-foreground">Manage branch locations and operations</p>
            </div>
            <Dialog open={isBranchDialogOpen} onOpenChange={setIsBranchDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleBranchAdd} className="flex items-center space-x-2 text-white" style={{ backgroundColor: '#912D8E' }}>
                  <Plus className="h-4 w-4" />
                  <span>Add Branch</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingBranch ? "Edit Branch" : "Add New Branch"}
                  </DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="branch-name">Branch Name *</Label>
                      <Input id="branch-name" value={branchFormData.name || ""} onChange={e => setBranchFormData({
                      ...branchFormData,
                      name: e.target.value
                    })} placeholder="Enter branch name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="branch-code">Branch Code *</Label>
                      <Input id="branch-code" value={branchFormData.code || ""} onChange={e => setBranchFormData({
                      ...branchFormData,
                      code: e.target.value
                    })} placeholder="Unique branch code" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="branch-company">Company *</Label>
                    <Select value={branchFormData.companyId || ""} onValueChange={value => setBranchFormData({
                    ...branchFormData,
                    companyId: value
                  })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select company" />
                      </SelectTrigger>
                      <SelectContent>
                        {companies.map(company => <SelectItem key={company.id} value={company.id}>
                            {company.name}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                   </div>

                  <div className="space-y-2">
                    <Label htmlFor="branch-address">Address *</Label>
                    <Textarea id="branch-address" value={branchFormData.address || ""} onChange={e => setBranchFormData({
                    ...branchFormData,
                    address: e.target.value
                  })} placeholder="Complete address" rows={3} />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="branch-city">City *</Label>
                      <Input id="branch-city" value={branchFormData.city || ""} onChange={e => setBranchFormData({
                      ...branchFormData,
                      city: e.target.value
                    })} placeholder="City" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="branch-state">State *</Label>
                      <Input id="branch-state" value={branchFormData.state || ""} onChange={e => setBranchFormData({
                      ...branchFormData,
                      state: e.target.value
                    })} placeholder="State" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="branch-pincode">Pincode *</Label>
                      <Input id="branch-pincode" value={branchFormData.pincode || ""} onChange={e => setBranchFormData({
                      ...branchFormData,
                      pincode: e.target.value
                    })} placeholder="Pincode" />
                    </div>
                  </div>


                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="branch-phone">Phone *</Label>
                      <Input id="branch-phone" value={branchFormData.phone || ""} onChange={e => setBranchFormData({
                      ...branchFormData,
                      phone: e.target.value
                    })} placeholder="Branch phone number" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="branch-email">Email *</Label>
                      <Input id="branch-email" type="email" value={branchFormData.email || ""} onChange={e => setBranchFormData({
                      ...branchFormData,
                      email: e.target.value
                    })} placeholder="Branch email address" />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsBranchDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleBranchSave}>
                      {editingBranch ? "Update" : "Create"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Branch Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Branch Details</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {branches.map(branch => <TableRow key={branch.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{branch.name}</div>
                          <div className="text-sm text-muted-foreground font-mono">
                            {branch.code}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>{branch.address}</span>
                          </div>
                          <div className="text-muted-foreground">{branch.city}, {branch.state} - {branch.pincode}</div>
                          <div className="text-muted-foreground">{branch.phone}</div>
                          <div className="text-muted-foreground">{branch.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="text-muted-foreground">{branch.phone}</div>
                          <div className="text-muted-foreground">{branch.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={branch.isActive ? "default" : "secondary"}
                               className={branch.isActive ? 'text-white' : ''}
                               style={branch.isActive ? { backgroundColor: '#912D8E' } : {}}>
                          {branch.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline" onClick={() => handleBranchEdit(branch)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleBranchDelete(branch.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>;
}