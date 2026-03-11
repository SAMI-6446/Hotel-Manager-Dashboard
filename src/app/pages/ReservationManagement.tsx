import { StatCard } from "../components/StatCard";
import { Card } from "../components/ui/card";
import { CalendarCheck, Clock, CheckCircle2, XCircle, TrendingUp, Calendar } from "lucide-react";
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
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";

const reservationsData = [
  {
    id: "RES001",
    guest: "John Smith",
    room: "205",
    type: "Double",
    checkIn: "2026-03-10",
    checkOut: "2026-03-15",
    nights: 5,
    amount: "$900",
    source: "Website",
    status: "Confirmed",
  },
  {
    id: "RES002",
    guest: "Emma Wilson",
    room: "312",
    type: "Suite",
    checkIn: "2026-03-11",
    checkOut: "2026-03-13",
    nights: 2,
    amount: "$700",
    source: "Booking.com",
    status: "Confirmed",
  },
  {
    id: "RES003",
    guest: "Michael Brown",
    room: "108",
    type: "Single",
    checkIn: "2026-03-12",
    checkOut: "2026-03-18",
    nights: 6,
    amount: "$720",
    source: "Phone",
    status: "Pending",
  },
  {
    id: "RES004",
    guest: "Sarah Davis",
    room: "405",
    type: "Deluxe",
    checkIn: "2026-03-10",
    checkOut: "2026-03-14",
    nights: 4,
    amount: "$1120",
    source: "Walk-in",
    status: "Checked-in",
  },
  {
    id: "RES005",
    guest: "James Johnson",
    room: "201",
    type: "Double",
    checkIn: "2026-03-13",
    checkOut: "2026-03-16",
    nights: 3,
    amount: "$540",
    source: "Website",
    status: "Confirmed",
  },
  {
    id: "RES006",
    guest: "Lisa Anderson",
    room: "304",
    type: "Deluxe",
    checkIn: "2026-03-14",
    checkOut: "2026-03-20",
    nights: 6,
    amount: "$1680",
    source: "Expedia",
    status: "Confirmed",
  },
  {
    id: "RES007",
    guest: "David Martinez",
    room: "115",
    type: "Single",
    checkIn: "2026-03-08",
    checkOut: "2026-03-10",
    nights: 2,
    amount: "$240",
    source: "Website",
    status: "Checked-out",
  },
  {
    id: "RES008",
    guest: "Anna Taylor",
    room: "220",
    type: "Double",
    checkIn: "2026-03-15",
    checkOut: "2026-03-18",
    nights: 3,
    amount: "$540",
    source: "Booking.com",
    status: "Pending",
  },
];

// Daily booking trend for this week
const dailyBookings = [
  { day: "Mon", bookings: 12, checkIns: 8, checkOuts: 5 },
  { day: "Tue", bookings: 15, checkIns: 10, checkOuts: 7 },
  { day: "Wed", bookings: 10, checkIns: 6, checkOuts: 9 },
  { day: "Thu", bookings: 18, checkIns: 12, checkOuts: 6 },
  { day: "Fri", bookings: 22, checkIns: 15, checkOuts: 8 },
  { day: "Sat", bookings: 25, checkIns: 18, checkOuts: 10 },
  { day: "Sun", bookings: 20, checkIns: 14, checkOuts: 12 },
];

// Monthly booking trend
const monthlyBookingTrend = [
  { month: "Jan", bookings: 245, revenue: 45000 },
  { month: "Feb", bookings: 268, revenue: 52000 },
  { month: "Mar", bookings: 298, revenue: 58000 },
  { month: "Apr", bookings: 312, revenue: 61000 },
  { month: "May", bookings: 285, revenue: 55000 },
  { month: "Jun", bookings: 348, revenue: 67000 },
];

// Booking sources
const bookingSources = [
  { source: "Website", count: 145, percentage: 42, revenue: 28000 },
  { source: "Booking.com", count: 98, percentage: 28, revenue: 19500 },
  { source: "Expedia", count: 62, percentage: 18, revenue: 12000 },
  { source: "Walk-in", count: 28, percentage: 8, revenue: 5200 },
  { source: "Phone", count: 15, percentage: 4, revenue: 2300 },
];

// Average length of stay
const lengthOfStayData = [
  { nights: "1 Night", count: 45 },
  { nights: "2 Nights", count: 82 },
  { nights: "3 Nights", count: 95 },
  { nights: "4-5 Nights", count: 68 },
  { nights: "6+ Nights", count: 58 },
];

// Upcoming check-ins and check-outs
const upcomingActivity = [
  { date: "Today", checkIns: 15, checkOuts: 12 },
  { date: "Tomorrow", checkIns: 18, checkOuts: 10 },
  { date: "Mar 08", checkIns: 12, checkOuts: 14 },
  { date: "Mar 09", checkIns: 20, checkOuts: 8 },
  { date: "Mar 10", checkIns: 16, checkOuts: 15 },
];

const statusBadgeVariant = (status: string) => {
  switch (status) {
    case "Confirmed":
      return "default";
    case "Pending":
      return "outline";
    case "Checked-in":
      return "secondary";
    case "Checked-out":
      return "secondary";
    case "Cancelled":
      return "destructive";
    default:
      return "outline";
  }
};

export function ReservationManagement() {
  const totalReservations = 348;
  const confirmedReservations = 284;
  const confirmationRate = ((confirmedReservations / totalReservations) * 100).toFixed(0);
  const avgStayLength = 3.2;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reservation Management</h1>
          <p className="text-slate-600 mt-1">Track bookings, check-ins, and reservation analytics</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <CalendarCheck className="w-4 h-4 mr-2" />
          New Reservation
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Reservations"
          value={totalReservations}
          change="+18% from last month"
          changeType="positive"
          icon={CalendarCheck}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        <StatCard
          title="Confirmation Rate"
          value={`${confirmationRate}%`}
          change="Excellent performance"
          changeType="positive"
          icon={CheckCircle2}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatCard
          title="Avg. Stay Length"
          value={`${avgStayLength} Days`}
          change="+0.3 from last month"
          changeType="positive"
          icon={Calendar}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
        <StatCard
          title="Pending"
          value="42"
          change="Awaiting confirmation"
          changeType="neutral"
          icon={Clock}
          iconColor="text-yellow-600"
          iconBg="bg-yellow-100"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Activity */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Daily Booking Activity (This Week)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyBookings}>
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
              <Bar dataKey="bookings" fill="#3b82f6" name="New Bookings" radius={[8, 8, 0, 0]} />
              <Bar dataKey="checkIns" fill="#22c55e" name="Check-ins" radius={[8, 8, 0, 0]} />
              <Bar dataKey="checkOuts" fill="#f59e0b" name="Check-outs" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Monthly Trend */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Monthly Booking Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyBookingTrend}>
              <defs>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey="bookings"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorBookings)"
                name="Total Bookings"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Sources Performance */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Booking Sources Performance</h2>
          <div className="space-y-4">
            {bookingSources.map((source) => (
              <div key={source.source} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-700">{source.source}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600">{source.count} bookings</span>
                    <span className="text-sm font-semibold text-slate-900">${source.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-blue-600 transition-all"
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Length of Stay Distribution */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Length of Stay Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={lengthOfStayData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" />
              <YAxis dataKey="nights" type="category" stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="#8b5cf6" name="Reservations" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Upcoming Activity */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Upcoming Check-ins & Check-outs</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={upcomingActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" stroke="#64748b" />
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
              dataKey="checkIns"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ fill: "#22c55e", r: 4 }}
              name="Check-ins"
            />
            <Line
              type="monotone"
              dataKey="checkOuts"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: "#f59e0b", r: 4 }}
              name="Check-outs"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Revenue and Bookings Comparison */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Monthly Revenue vs Bookings</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyBookingTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis yAxisId="left" stroke="#64748b" />
            <YAxis yAxisId="right" orientation="right" stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Bar yAxisId="left" dataKey="bookings" fill="#3b82f6" name="Bookings" radius={[8, 8, 0, 0]} />
            <Bar yAxisId="right" dataKey="revenue" fill="#22c55e" name="Revenue ($)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* All Reservations Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">All Reservations</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Filter by Date</Button>
            <Button variant="outline" size="sm">Filter by Status</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Guest Name</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Check-out</TableHead>
              <TableHead>Nights</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservationsData.map((reservation) => (
              <TableRow key={reservation.id}>
                <TableCell className="font-medium">{reservation.id}</TableCell>
                <TableCell>{reservation.guest}</TableCell>
                <TableCell>{reservation.room}</TableCell>
                <TableCell>{reservation.type}</TableCell>
                <TableCell>{reservation.checkIn}</TableCell>
                <TableCell>{reservation.checkOut}</TableCell>
                <TableCell>{reservation.nights}</TableCell>
                <TableCell>
                  <Badge variant="outline">{reservation.source}</Badge>
                </TableCell>
                <TableCell className="font-medium">{reservation.amount}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(reservation.status)}>
                    {reservation.status}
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