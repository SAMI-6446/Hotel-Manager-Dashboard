import { StatCard } from "../components/StatCard";
import { Card } from "../components/ui/card";
import { DoorOpen, DoorClosed, Wrench, CheckCircle, Calendar, TrendingUp } from "lucide-react";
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
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const roomsData = [
  { id: "101", type: "Single", status: "Occupied", guest: "John Smith", price: "$120", floor: "1", checkOut: "Mar 15", cleanStatus: "Clean" },
  { id: "102", type: "Single", status: "Available", guest: "-", price: "$120", floor: "1", checkOut: "-", cleanStatus: "Clean" },
  { id: "103", type: "Double", status: "Occupied", guest: "Emma Wilson", price: "$180", floor: "1", checkOut: "Mar 13", cleanStatus: "Clean" },
  { id: "104", type: "Single", status: "Available", guest: "-", price: "$120", floor: "1", checkOut: "-", cleanStatus: "Clean" },
  { id: "201", type: "Double", status: "Available", guest: "-", price: "$180", floor: "2", checkOut: "-", cleanStatus: "Clean" },
  { id: "202", type: "Suite", status: "Occupied", guest: "Michael Brown", price: "$350", floor: "2", checkOut: "Mar 18", cleanStatus: "Clean" },
  { id: "203", type: "Single", status: "Maintenance", guest: "-", price: "$120", floor: "2", checkOut: "-", cleanStatus: "Repair" },
  { id: "204", type: "Double", status: "Occupied", guest: "Anna Lee", price: "$180", floor: "2", checkOut: "Mar 12", cleanStatus: "Clean" },
  { id: "301", type: "Deluxe", status: "Occupied", guest: "Sarah Davis", price: "$280", floor: "3", checkOut: "Mar 14", cleanStatus: "Clean" },
  { id: "302", type: "Suite", status: "Available", guest: "-", price: "$350", floor: "3", checkOut: "-", cleanStatus: "Clean" },
  { id: "303", type: "Double", status: "Occupied", guest: "James Johnson", price: "$180", floor: "3", checkOut: "Mar 16", cleanStatus: "Clean" },
  { id: "304", type: "Deluxe", status: "Reserved", guest: "Lisa Anderson", price: "$280", floor: "3", checkOut: "Mar 20", cleanStatus: "Cleaning" },
  { id: "305", type: "Suite", status: "Occupied", guest: "David Chen", price: "$350", floor: "3", checkOut: "Mar 17", cleanStatus: "Clean" },
  { id: "401", type: "Deluxe", status: "Available", guest: "-", price: "$280", floor: "4", checkOut: "-", cleanStatus: "Clean" },
  { id: "402", type: "Suite", status: "Occupied", guest: "Maria Garcia", price: "$350", floor: "4", checkOut: "Mar 19", cleanStatus: "Clean" },
];

const roomTypeStats = [
  { type: "Single", total: 30, occupied: 18, available: 10, maintenance: 2, revenue: 2160 },
  { type: "Double", total: 40, occupied: 28, available: 11, maintenance: 1, revenue: 5040 },
  { type: "Suite", total: 15, occupied: 10, available: 5, maintenance: 0, revenue: 3500 },
  { type: "Deluxe", total: 15, occupied: 11, available: 3, maintenance: 1, revenue: 3080 },
];

// Occupancy rate over time (daily for this week)
const weeklyOccupancy = [
  { day: "Mon", rate: 82, rooms: 82 },
  { day: "Tue", rate: 78, rooms: 78 },
  { day: "Wed", rate: 85, rooms: 85 },
  { day: "Thu", rate: 88, rooms: 88 },
  { day: "Fri", rate: 92, rooms: 92 },
  { day: "Sat", rate: 95, rooms: 95 },
  { day: "Sun", rate: 87, rooms: 87 },
];

// Monthly occupancy trend
const monthlyOccupancy = [
  { month: "Jan", rate: 72 },
  { month: "Feb", rate: 76 },
  { month: "Mar", rate: 85 },
  { month: "Apr", rate: 88 },
  { month: "May", rate: 82 },
  { month: "Jun", rate: 90 },
];

// Room revenue by type
const revenueByType = [
  { name: "Single", value: 2160, color: "#3b82f6" },
  { name: "Double", value: 5040, color: "#10b981" },
  { name: "Suite", value: 3500, color: "#f59e0b" },
  { name: "Deluxe", value: 3080, color: "#8b5cf6" },
];

// Housekeeping status
const housekeepingData = [
  { floor: "Floor 1", clean: 8, cleaning: 2, pending: 1 },
  { floor: "Floor 2", clean: 10, cleaning: 1, pending: 2 },
  { floor: "Floor 3", clean: 12, cleaning: 3, pending: 0 },
  { floor: "Floor 4", clean: 9, cleaning: 2, pending: 1 },
];

const statusBadgeVariant = (status: string) => {
  switch (status) {
    case "Occupied":
      return "destructive";
    case "Available":
      return "default";
    case "Maintenance":
      return "secondary";
    case "Reserved":
      return "outline";
    default:
      return "outline";
  }
};

const cleanStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "Clean":
      return "default";
    case "Cleaning":
      return "outline";
    case "Repair":
      return "secondary";
    default:
      return "outline";
  }
};

export function RoomManagement() {
  const totalRooms = 100;
  const occupiedRooms = 67;
  const occupancyRate = ((occupiedRooms / totalRooms) * 100).toFixed(0);
  const dailyRevenue = roomTypeStats.reduce((sum, type) => sum + type.revenue, 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Room Management</h1>
          <p className="text-slate-600 mt-1">Monitor room status, occupancy, and revenue analytics</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <DoorOpen className="w-4 h-4 mr-2" />
          Add New Room
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Rooms"
          value={totalRooms}
          change="All room types"
          changeType="neutral"
          icon={DoorOpen}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        <StatCard
          title="Occupancy Rate"
          value={`${occupancyRate}%`}
          change="+5% from last week"
          changeType="positive"
          icon={TrendingUp}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatCard
          title="Available Rooms"
          value="29"
          change="Ready for booking"
          changeType="positive"
          icon={CheckCircle}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-100"
        />
        <StatCard
          title="Daily Revenue"
          value={`$${dailyRevenue.toLocaleString()}`}
          change="From occupied rooms"
          changeType="positive"
          icon={DoorClosed}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Occupancy Rate */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Weekly Occupancy Rate</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyOccupancy}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: "#3b82f6", r: 5 }}
                name="Occupancy Rate (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Monthly Occupancy Trend */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Monthly Occupancy Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyOccupancy}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="rate" fill="#10b981" name="Occupancy Rate (%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Room Status by Type */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Room Status by Type</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={roomTypeStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="type" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="occupied" fill="#ef4444" name="Occupied" radius={[8, 8, 0, 0]} />
              <Bar dataKey="available" fill="#22c55e" name="Available" radius={[8, 8, 0, 0]} />
              <Bar dataKey="maintenance" fill="#f97316" name="Maintenance" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Revenue Distribution by Room Type */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Daily Revenue by Room Type</h2>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {revenueByType.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Housekeeping Status */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Housekeeping Status by Floor</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={housekeepingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="floor" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Bar dataKey="clean" fill="#22c55e" name="Clean" radius={[8, 8, 0, 0]} />
            <Bar dataKey="cleaning" fill="#f59e0b" name="In Progress" radius={[8, 8, 0, 0]} />
            <Bar dataKey="pending" fill="#ef4444" name="Pending" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Room Type Performance */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Room Type Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {roomTypeStats.map((type) => (
            <div key={type.type} className="p-4 border border-slate-200 rounded-lg">
              <h3 className="text-sm font-medium text-slate-600 mb-3">{type.type} Rooms</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">Total:</span>
                  <span className="text-sm font-semibold">{type.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">Occupied:</span>
                  <span className="text-sm font-semibold text-red-600">{type.occupied}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">Available:</span>
                  <span className="text-sm font-semibold text-green-600">{type.available}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">Occupancy:</span>
                  <span className="text-sm font-semibold text-blue-600">
                    {((type.occupied / type.total) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-xs text-slate-500">Daily Revenue:</span>
                  <span className="text-sm font-bold text-purple-600">${type.revenue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* All Rooms Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">All Rooms</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Filter by Floor</Button>
            <Button variant="outline" size="sm">Filter by Status</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Room ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Floor</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Clean Status</TableHead>
              <TableHead>Current Guest</TableHead>
              <TableHead>Check-out</TableHead>
              <TableHead>Price/Night</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roomsData.map((room) => (
              <TableRow key={room.id}>
                <TableCell className="font-medium">{room.id}</TableCell>
                <TableCell>{room.type}</TableCell>
                <TableCell>{room.floor}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(room.status)}>
                    {room.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={cleanStatusBadgeVariant(room.cleanStatus)}>
                    {room.cleanStatus}
                  </Badge>
                </TableCell>
                <TableCell>{room.guest}</TableCell>
                <TableCell>{room.checkOut}</TableCell>
                <TableCell className="font-medium">{room.price}</TableCell>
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
