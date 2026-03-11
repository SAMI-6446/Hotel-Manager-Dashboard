import { StatCard } from "../components/StatCard";
import { Card } from "../components/ui/card";
import { UserCog, Users, Clock, Award } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const staffData = [
  {
    id: "S001",
    name: "Alice Cooper",
    role: "Front Desk",
    shift: "Morning",
    status: "On Duty",
    phone: "+1 234-567-8911",
    performance: "Excellent",
  },
  {
    id: "S002",
    name: "Bob Williams",
    role: "Housekeeping",
    shift: "Morning",
    status: "On Duty",
    phone: "+1 234-567-8912",
    performance: "Good",
  },
  {
    id: "S003",
    name: "Carol Martinez",
    role: "Manager",
    shift: "Day",
    status: "On Duty",
    phone: "+1 234-567-8913",
    performance: "Excellent",
  },
  {
    id: "S004",
    name: "David Lee",
    role: "Maintenance",
    shift: "Evening",
    status: "Off Duty",
    phone: "+1 234-567-8914",
    performance: "Good",
  },
  {
    id: "S005",
    name: "Eva Rodriguez",
    role: "Front Desk",
    shift: "Evening",
    status: "On Duty",
    phone: "+1 234-567-8915",
    performance: "Excellent",
  },
  {
    id: "S006",
    name: "Frank Thomas",
    role: "Security",
    shift: "Night",
    status: "On Duty",
    phone: "+1 234-567-8916",
    performance: "Good",
  },
  {
    id: "S007",
    name: "Grace Kim",
    role: "Housekeeping",
    shift: "Morning",
    status: "On Leave",
    phone: "+1 234-567-8917",
    performance: "Good",
  },
  {
    id: "S008",
    name: "Henry Chen",
    role: "Chef",
    shift: "Day",
    status: "On Duty",
    phone: "+1 234-567-8918",
    performance: "Excellent",
  },
];

const departmentDistribution = [
  { name: "Front Desk", value: 12, color: "#3b82f6" },
  { name: "Housekeeping", value: 25, color: "#10b981" },
  { name: "Maintenance", value: 8, color: "#f59e0b" },
  { name: "Security", value: 10, color: "#ef4444" },
  { name: "Kitchen", value: 15, color: "#8b5cf6" },
  { name: "Management", value: 5, color: "#ec4899" },
];

const statusBadgeVariant = (status: string) => {
  switch (status) {
    case "On Duty":
      return "default";
    case "Off Duty":
      return "outline";
    case "On Leave":
      return "secondary";
    default:
      return "outline";
  }
};

const performanceBadgeVariant = (performance: string) => {
  switch (performance) {
    case "Excellent":
      return "default";
    case "Good":
      return "secondary";
    case "Average":
      return "outline";
    default:
      return "outline";
  }
};

export function StaffManagement() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Staff Management</h1>
          <p className="text-slate-600 mt-1">Manage hotel staff and schedules</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <UserCog className="w-4 h-4 mr-2" />
          Add New Staff
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Staff"
          value="75"
          change="All departments"
          changeType="neutral"
          icon={Users}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        <StatCard
          title="On Duty"
          value="52"
          change="Currently working"
          changeType="positive"
          icon={UserCog}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatCard
          title="On Leave"
          value="8"
          change="Absent today"
          changeType="neutral"
          icon={Clock}
          iconColor="text-yellow-600"
          iconBg="bg-yellow-100"
        />
        <StatCard
          title="Top Performers"
          value="23"
          change="Excellent rating"
          changeType="positive"
          icon={Award}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
      </div>

      {/* Department Distribution */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Staff by Department</h2>
        <div className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentDistribution.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Staff Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">All Staff Members</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Filter</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Staff ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Shift</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Performance</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {staffData.map((staff) => (
              <TableRow key={staff.id}>
                <TableCell className="font-medium">{staff.id}</TableCell>
                <TableCell>{staff.name}</TableCell>
                <TableCell>{staff.role}</TableCell>
                <TableCell>{staff.shift}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(staff.status)}>
                    {staff.status}
                  </Badge>
                </TableCell>
                <TableCell>{staff.phone}</TableCell>
                <TableCell>
                  <Badge variant={performanceBadgeVariant(staff.performance)}>
                    {staff.performance}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">View</Button>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}