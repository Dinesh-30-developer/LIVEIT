import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Avatar, AvatarContent, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import {
  Search,
  Filter,
  Plus,
  User,
  Phone,
  Mail,
  Calendar,
  MapPin,
  IndianRupee,
  Clock,
  AlertTriangle,
  CheckCircle,
  MessageCircle,
  FileText,
  Edit,
  Trash2,
  Eye,
  Download
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TenantManagementProps {
  onBack: () => void;
  ownerId: string;
}

interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  pgName: string;
  roomType: string;
  roomNumber: string;
  checkInDate: string;
  leaseEndDate: string;
  monthlyRent: number;
  securityDeposit: number;
  depositStatus: 'paid' | 'pending' | 'partial';
  rentStatus: 'current' | 'due' | 'overdue';
  lastPayment: string;
  nextDueDate: string;
  totalDue: number;
  status: 'active' | 'notice-given' | 'vacated';
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  documents: {
    type: string;
    status: 'verified' | 'pending' | 'rejected';
  }[];
  complaints: number;
  rating: number;
}

export function TenantManagement({ onBack, ownerId }: TenantManagementProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [showAddTenant, setShowAddTenant] = useState(false);

  // Mock tenant data
  const mockTenants: Tenant[] = [
    {
      id: '1',
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      phone: '+91 9876543210',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      pgName: 'Comfort Zone PG',
      roomType: 'Double Sharing',
      roomNumber: 'R-101',
      checkInDate: '2023-08-15',
      leaseEndDate: '2024-08-15',
      monthlyRent: 12000,
      securityDeposit: 24000,
      depositStatus: 'paid',
      rentStatus: 'current',
      lastPayment: '2024-01-01',
      nextDueDate: '2024-02-01',
      totalDue: 0,
      status: 'active',
      emergencyContact: {
        name: 'Suresh Sharma',
        phone: '+91 9876543211',
        relation: 'Father'
      },
      documents: [
        { type: 'Aadhar Card', status: 'verified' },
        { type: 'PAN Card', status: 'verified' },
        { type: 'College ID', status: 'pending' }
      ],
      complaints: 0,
      rating: 4.5
    },
    {
      id: '2',
      name: 'Priya Patel',
      email: 'priya@example.com',
      phone: '+91 8765432109',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      pgName: 'Safe Haven Girls PG',
      roomType: 'Single Occupancy',
      roomNumber: 'R-205',
      checkInDate: '2023-09-01',
      leaseEndDate: '2024-09-01',
      monthlyRent: 15000,
      securityDeposit: 30000,
      depositStatus: 'paid',
      rentStatus: 'due',
      lastPayment: '2023-12-01',
      nextDueDate: '2024-01-01',
      totalDue: 15000,
      status: 'active',
      emergencyContact: {
        name: 'Rekha Patel',
        phone: '+91 8765432108',
        relation: 'Mother'
      },
      documents: [
        { type: 'Aadhar Card', status: 'verified' },
        { type: 'PAN Card', status: 'verified' },
        { type: 'Bank Statement', status: 'verified' }
      ],
      complaints: 1,
      rating: 4.2
    },
    {
      id: '3',
      name: 'Amit Kumar',
      email: 'amit@example.com',
      phone: '+91 7654321098',
      pgName: 'Comfort Zone PG',
      roomType: 'Triple Sharing',
      roomNumber: 'R-302',
      checkInDate: '2023-10-15',
      leaseEndDate: '2024-10-15',
      monthlyRent: 9000,
      securityDeposit: 18000,
      depositStatus: 'partial',
      rentStatus: 'overdue',
      lastPayment: '2023-11-15',
      nextDueDate: '2023-12-15',
      totalDue: 27000,
      status: 'notice-given',
      emergencyContact: {
        name: 'Raj Kumar',
        phone: '+91 7654321097',
        relation: 'Father'
      },
      documents: [
        { type: 'Aadhar Card', status: 'verified' },
        { type: 'PAN Card', status: 'rejected' },
        { type: 'Income Certificate', status: 'pending' }
      ],
      complaints: 3,
      rating: 2.8
    }
  ];

  const [tenants] = useState<Tenant[]>(mockTenants);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'notice-given':
        return 'bg-yellow-100 text-yellow-700';
      case 'vacated':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRentStatusColor = (status: string) => {
    switch (status) {
      case 'current':
        return 'bg-green-100 text-green-700';
      case 'due':
        return 'bg-yellow-100 text-yellow-700';
      case 'overdue':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filterTenants = (filter: string) => {
    let filtered = tenants;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(tenant =>
        tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tenant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tenant.roomNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply tab filter
    switch (filter) {
      case 'active':
        return filtered.filter(t => t.status === 'active');
      case 'due':
        return filtered.filter(t => t.rentStatus === 'due' || t.rentStatus === 'overdue');
      case 'notice':
        return filtered.filter(t => t.status === 'notice-given');
      case 'issues':
        return filtered.filter(t => t.complaints > 0 || t.documents.some(d => d.status === 'rejected'));
      default:
        return filtered;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysRemaining = (dateString: string) => {
    const today = new Date();
    const targetDate = new Date(dateString);
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const TenantCard = ({ tenant }: { tenant: Tenant }) => (
    <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedTenant(tenant)}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <Avatar className="w-12 h-12">
            {tenant.avatar ? (
              <ImageWithFallback
                src={tenant.avatar}
                alt={tenant.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <AvatarFallback>
                {tenant.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            )}
          </Avatar>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium truncate">{tenant.name}</h4>
              <Badge className={getStatusColor(tenant.status)}>
                {tenant.status.replace('-', ' ')}
              </Badge>
            </div>

            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3" />
                <span>{tenant.pgName} • Room {tenant.roomNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3" />
                <span>{tenant.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <IndianRupee className="w-3 h-3" />
                <span>₹{tenant.monthlyRent.toLocaleString()}/month</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3">
              <Badge className={getRentStatusColor(tenant.rentStatus)}>
                {tenant.rentStatus === 'current' ? 'Rent Current' : 
                 tenant.rentStatus === 'due' ? 'Payment Due' : 'Overdue'}
              </Badge>
              
              {tenant.totalDue > 0 && (
                <span className="text-sm font-medium text-red-600">
                  Due: ₹{tenant.totalDue.toLocaleString()}
                </span>
              )}
            </div>

            {tenant.complaints > 0 && (
              <div className="flex items-center gap-1 mt-2 text-sm text-orange-600">
                <AlertTriangle className="w-3 h-3" />
                <span>{tenant.complaints} complaint(s)</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const TenantDetails = ({ tenant }: { tenant: Tenant }) => (
    <Dialog open={!!selectedTenant} onOpenChange={() => setSelectedTenant(null)}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              {tenant.avatar ? (
                <ImageWithFallback
                  src={tenant.avatar}
                  alt={tenant.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <AvatarFallback>
                  {tenant.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              )}
            </Avatar>
            <div>
              <div>{tenant.name}</div>
              <div className="text-sm text-muted-foreground">{tenant.email}</div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span>{tenant.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{tenant.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{tenant.phone}</span>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm font-medium">Emergency Contact</p>
                    <div className="text-sm text-muted-foreground">
                      <p>{tenant.emergencyContact.name} ({tenant.emergencyContact.relation})</p>
                      <p>{tenant.emergencyContact.phone}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Lease Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Lease Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">PG:</span>
                    <span>{tenant.pgName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Room:</span>
                    <span>{tenant.roomNumber} ({tenant.roomType})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Check-in:</span>
                    <span>{formatDate(tenant.checkInDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lease End:</span>
                    <span>{formatDate(tenant.leaseEndDate)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monthly Rent:</span>
                    <span className="font-medium">₹{tenant.monthlyRent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Security Deposit:</span>
                    <span>₹{tenant.securityDeposit.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Rent Status</p>
                      <Badge className={getRentStatusColor(tenant.rentStatus)}>
                        {tenant.rentStatus}
                      </Badge>
                    </div>
                    <IndianRupee className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Days to Lease End</p>
                      <p className="text-xl font-semibold">{getDaysRemaining(tenant.leaseEndDate)}</p>
                    </div>
                    <Calendar className="w-8 h-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Complaints</p>
                      <p className="text-xl font-semibold">{tenant.complaints}</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="payments" className="space-y-4">
            <div className="flex items-center justify-between">
              <h4>Payment History</h4>
              <Button size="sm">Record Payment</Button>
            </div>
            
            <Card>
              <CardContent className="p-4">
                <div className="text-center py-8">
                  <IndianRupee className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h4>Payment History</h4>
                  <p className="text-muted-foreground">Payment tracking features will be available here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-4">
            <div className="flex items-center justify-between">
              <h4>Documents</h4>
              <Button size="sm">Request Document</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tenant.documents.map((doc, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-blue-500" />
                        <div>
                          <p className="font-medium">{doc.type}</p>
                          <Badge className={getDocumentStatusColor(doc.status)}>
                            {doc.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <h4>Activity History</h4>
            <Card>
              <CardContent className="p-4">
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h4>Activity History</h4>
                  <p className="text-muted-foreground">Tenant activity history will be shown here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline">
            <MessageCircle className="w-4 h-4 mr-2" />
            Message
          </Button>
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button variant="destructive">
            <Trash2 className="w-4 h-4 mr-2" />
            Remove
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Back to Dashboard
            </Button>
            <h1 className="font-medium">Tenant Management</h1>
            <Button 
              onClick={() => setShowAddTenant(true)}
              className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Tenant
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search tenants by name, email, or room..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tenant List */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All ({tenants.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({tenants.filter(t => t.status === 'active').length})</TabsTrigger>
            <TabsTrigger value="due">Due ({tenants.filter(t => t.rentStatus === 'due' || t.rentStatus === 'overdue').length})</TabsTrigger>
            <TabsTrigger value="notice">Notice ({tenants.filter(t => t.status === 'notice-given').length})</TabsTrigger>
            <TabsTrigger value="issues">Issues ({tenants.filter(t => t.complaints > 0).length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <TenantList tenants={filterTenants('all')} />
          </TabsContent>
          <TabsContent value="active" className="mt-6">
            <TenantList tenants={filterTenants('active')} />
          </TabsContent>
          <TabsContent value="due" className="mt-6">
            <TenantList tenants={filterTenants('due')} />
          </TabsContent>
          <TabsContent value="notice" className="mt-6">
            <TenantList tenants={filterTenants('notice')} />
          </TabsContent>
          <TabsContent value="issues" className="mt-6">
            <TenantList tenants={filterTenants('issues')} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Tenant Details Modal */}
      {selectedTenant && <TenantDetails tenant={selectedTenant} />}
    </div>
  );

  function TenantList({ tenants }: { tenants: Tenant[] }) {
    if (tenants.length === 0) {
      return (
        <div className="text-center py-12">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3>No tenants found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery ? 'Try adjusting your search criteria' : 'No tenants match the current filter'}
          </p>
          {!searchQuery && (
            <Button onClick={() => setShowAddTenant(true)}>
              Add First Tenant
            </Button>
          )}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tenants.map((tenant) => (
          <TenantCard key={tenant.id} tenant={tenant} />
        ))}
      </div>
    );
  }
}