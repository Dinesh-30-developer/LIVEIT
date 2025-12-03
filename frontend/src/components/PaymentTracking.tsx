import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import {
  Search,
  Filter,
  Plus,
  IndianRupee,
  Calendar as CalendarIcon,
  Clock,
  AlertTriangle,
  CheckCircle,
  Download,
  Send,
  TrendingUp,
  TrendingDown,
  Users,
  Receipt,
  CreditCard,
  Smartphone,
  Building,
  ArrowLeft
} from 'lucide-react';

interface PaymentTrackingProps {
  onBack: () => void;
  ownerId: string;
}

interface PaymentRecord {
  id: string;
  tenantName: string;
  tenantId: string;
  pgName: string;
  roomNumber: string;
  amount: number;
  type: 'rent' | 'deposit' | 'maintenance' | 'penalty' | 'refund';
  status: 'paid' | 'pending' | 'overdue' | 'failed';
  dueDate: string;
  paidDate?: string;
  paymentMethod?: 'cash' | 'upi' | 'card' | 'bank-transfer';
  transactionId?: string;
  notes?: string;
  month: string;
  year: number;
}

interface PaymentReminder {
  id: string;
  tenantName: string;
  amount: number;
  dueDate: string;
  daysOverdue: number;
  remindersSent: number;
  lastReminderDate?: string;
}

export function PaymentTracking({ onBack, ownerId }: PaymentTrackingProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDateRange, setSelectedDateRange] = useState<{ from: Date | undefined, to: Date | undefined }>({
    from: undefined,
    to: undefined
  });
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [showReminder, setShowReminder] = useState(false);

  // Mock payment data
  const mockPayments: PaymentRecord[] = [
    {
      id: '1',
      tenantName: 'Rahul Sharma',
      tenantId: 'T001',
      pgName: 'Comfort Zone PG',
      roomNumber: 'R-101',
      amount: 12000,
      type: 'rent',
      status: 'paid',
      dueDate: '2024-01-01',
      paidDate: '2024-01-01',
      paymentMethod: 'upi',
      transactionId: 'TXN123456789',
      month: 'January',
      year: 2024
    },
    {
      id: '2',
      tenantName: 'Priya Patel',
      tenantId: 'T002',
      pgName: 'Safe Haven Girls PG',
      roomNumber: 'R-205',
      amount: 15000,
      type: 'rent',
      status: 'overdue',
      dueDate: '2024-01-01',
      month: 'January',
      year: 2024
    },
    {
      id: '3',
      tenantName: 'Amit Kumar',
      tenantId: 'T003',
      pgName: 'Comfort Zone PG',
      roomNumber: 'R-302',
      amount: 9000,
      type: 'rent',
      status: 'overdue',
      dueDate: '2023-12-01',
      month: 'December',
      year: 2023
    },
    {
      id: '4',
      tenantName: 'Rahul Sharma',
      tenantId: 'T001',
      pgName: 'Comfort Zone PG',
      roomNumber: 'R-101',
      amount: 24000,
      type: 'deposit',
      status: 'paid',
      dueDate: '2023-08-15',
      paidDate: '2023-08-15',
      paymentMethod: 'bank-transfer',
      transactionId: 'TXN987654321',
      month: 'August',
      year: 2023
    }
  ];

  const mockReminders: PaymentReminder[] = [
    {
      id: '1',
      tenantName: 'Priya Patel',
      amount: 15000,
      dueDate: '2024-01-01',
      daysOverdue: 20,
      remindersSent: 2,
      lastReminderDate: '2024-01-15'
    },
    {
      id: '2',
      tenantName: 'Amit Kumar',
      amount: 18000,
      dueDate: '2023-12-01',
      daysOverdue: 51,
      remindersSent: 4,
      lastReminderDate: '2024-01-10'
    }
  ];

  const [payments] = useState<PaymentRecord[]>(mockPayments);
  const [reminders] = useState<PaymentReminder[]>(mockReminders);

  // Calculate statistics
  const totalCollected = payments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPending = payments
    .filter(p => p.status === 'pending' || p.status === 'overdue')
    .reduce((sum, p) => sum + p.amount, 0);

  const currentMonthCollection = payments
    .filter(p => p.status === 'paid' && p.month === 'January' && p.year === 2024)
    .reduce((sum, p) => sum + p.amount, 0);

  const overdueCount = payments.filter(p => p.status === 'overdue').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'overdue':
        return 'bg-red-100 text-red-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'rent':
        return 'bg-blue-100 text-blue-700';
      case 'deposit':
        return 'bg-purple-100 text-purple-700';
      case 'maintenance':
        return 'bg-orange-100 text-orange-700';
      case 'penalty':
        return 'bg-red-100 text-red-700';
      case 'refund':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysOverdue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const filterPayments = (filter: string) => {
    let filtered = payments;

    if (searchQuery) {
      filtered = filtered.filter(payment =>
        payment.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.transactionId?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (filter) {
      case 'paid':
        return filtered.filter(p => p.status === 'paid');
      case 'pending':
        return filtered.filter(p => p.status === 'pending');
      case 'overdue':
        return filtered.filter(p => p.status === 'overdue');
      case 'rent':
        return filtered.filter(p => p.type === 'rent');
      case 'deposit':
        return filtered.filter(p => p.type === 'deposit');
      default:
        return filtered;
    }
  };

  const PaymentCard = ({ payment }: { payment: PaymentRecord }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-medium">{payment.tenantName}</h4>
            <p className="text-sm text-muted-foreground">
              {payment.pgName} • Room {payment.roomNumber}
            </p>
          </div>
          <div className="text-right">
            <p className="font-semibold">₹{payment.amount.toLocaleString()}</p>
            <Badge className={getTypeColor(payment.type)}>
              {payment.type}
            </Badge>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <CalendarIcon className="w-3 h-3" />
              <span>Due: {formatDate(payment.dueDate)}</span>
            </div>
            {payment.paidDate && (
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <span>Paid: {formatDate(payment.paidDate)}</span>
              </div>
            )}
          </div>
          <Badge className={getStatusColor(payment.status)}>
            {payment.status}
          </Badge>
        </div>

        {payment.status === 'overdue' && (
          <div className="flex items-center gap-1 text-sm text-red-600 mb-3">
            <AlertTriangle className="w-3 h-3" />
            <span>{getDaysOverdue(payment.dueDate)} days overdue</span>
          </div>
        )}

        {payment.paymentMethod && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              {payment.paymentMethod === 'upi' && <Smartphone className="w-3 h-3" />}
              {payment.paymentMethod === 'card' && <CreditCard className="w-3 h-3" />}
              {payment.paymentMethod === 'bank-transfer' && <Building className="w-3 h-3" />}
              {payment.paymentMethod === 'cash' && <IndianRupee className="w-3 h-3" />}
              <span className="capitalize">{payment.paymentMethod.replace('-', ' ')}</span>
            </div>
            {payment.transactionId && (
              <span className="text-muted-foreground font-mono text-xs">
                {payment.transactionId}
              </span>
            )}
          </div>
        )}

        <div className="flex gap-2 mt-3">
          <Button variant="outline" size="sm" className="flex-1">
            <Receipt className="w-3 h-3 mr-1" />
            Receipt
          </Button>
          {payment.status === 'overdue' && (
            <Button variant="outline" size="sm" className="flex-1">
              <Send className="w-3 h-3 mr-1" />
              Remind
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
            <h1 className="font-medium">Payment Tracking</h1>
            <Button 
              onClick={() => setShowAddPayment(true)}
              className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Record Payment
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="reminders">Reminders</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Collected</p>
                      <p className="text-2xl font-bold text-green-600">₹{totalCollected.toLocaleString()}</p>
                    </div>
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                  <p className="text-xs text-green-600 mt-2">+15% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pending Amount</p>
                      <p className="text-2xl font-bold text-yellow-600">₹{totalPending.toLocaleString()}</p>
                    </div>
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-yellow-600" />
                    </div>
                  </div>
                  <p className="text-xs text-yellow-600 mt-2">{overdueCount} overdue payments</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">This Month</p>
                      <p className="text-2xl font-bold">₹{currentMonthCollection.toLocaleString()}</p>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <CalendarIcon className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                  <p className="text-xs text-blue-600 mt-2">January 2024</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Collection Rate</p>
                      <p className="text-2xl font-bold">78%</p>
                    </div>
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                  <p className="text-xs text-purple-600 mt-2">On-time payments</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-64">
                    <div className="space-y-4">
                      {payments.filter(p => p.status === 'paid').slice(0, 5).map((payment) => (
                        <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">{payment.tenantName}</p>
                            <p className="text-sm text-muted-foreground">
                              {payment.month} {payment.year} • {payment.type}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-green-600">₹{payment.amount.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">
                              {payment.paidDate && formatDate(payment.paidDate)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Overdue Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-64">
                    <div className="space-y-4">
                      {payments.filter(p => p.status === 'overdue').map((payment) => (
                        <div key={payment.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                          <div>
                            <p className="font-medium">{payment.tenantName}</p>
                            <p className="text-sm text-muted-foreground">
                              Room {payment.roomNumber} • {getDaysOverdue(payment.dueDate)} days overdue
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-red-600">₹{payment.amount.toLocaleString()}</p>
                            <Button size="sm" variant="outline">
                              <Send className="w-3 h-3 mr-1" />
                              Remind
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search payments..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="overdue">Overdue</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline">
                      <Filter className="w-4 h-4 mr-2" />
                      More Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterPayments('all').map((payment) => (
                <PaymentCard key={payment.id} payment={payment} />
              ))}
            </div>
          </TabsContent>

          {/* Reminders Tab */}
          <TabsContent value="reminders" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3>Payment Reminders</h3>
              <Button 
                onClick={() => setShowReminder(true)}
                className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Reminders
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reminders.map((reminder) => (
                <Card key={reminder.id} className="border-orange-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{reminder.tenantName}</h4>
                        <p className="text-sm text-muted-foreground">
                          Due: {formatDate(reminder.dueDate)}
                        </p>
                      </div>
                      <Badge className="bg-red-100 text-red-700">
                        {reminder.daysOverdue} days overdue
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Amount:</span>
                        <span className="font-medium">₹{reminder.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Reminders sent:</span>
                        <span>{reminder.remindersSent}</span>
                      </div>
                      {reminder.lastReminderDate && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Last reminder:</span>
                          <span>{formatDate(reminder.lastReminderDate)}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Send className="w-3 h-3 mr-1" />
                        Send Reminder
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Receipt className="w-3 h-3 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3>Payment Reports</h3>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>

            <Card>
              <CardContent className="p-8">
                <div className="text-center">
                  <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h4>Detailed Reports</h4>
                  <p className="text-muted-foreground">
                    Advanced payment analytics and reports will be available here
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}