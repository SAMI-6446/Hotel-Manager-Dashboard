import { StatCard } from "../components/StatCard";
import { Card } from "../components/ui/card";
import {
  DollarSign,
  TrendingUp,
  Users,
  DoorOpen,
  CalendarCheck,
  Star,
  UserCog,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Badge } from "../components/ui/badge";

// Comprehensive overview data
const weeklyRevenue = [
  { id: "mon", day: "Mon", revenue: 2300, cost: 1100, profit: 1200 },
  { id: "tue", day: "Tue", revenue: 2100, cost: 1050, profit: 1050 },
  { id: "wed", day: "Wed", revenue: 2500, cost: 1200, profit: 1300 },
  { id: "thu", day: "Thu", revenue: 2800, cost: 1300, profit: 1500 },
  { id: "fri", day: "Fri", revenue: 3200, cost: 1400, profit: 1800 },
  { id: "sat", day: "Sat", revenue: 3500, cost: 1500, profit: 2000 },
  { id: "sun", day: "Sun", revenue: 3100, cost: 1350, profit: 1750 },
];

const occupancyTrend = [
  { id: "occ-mon", day: "Mon", rate: 82 },
  { id: "occ-tue", day: "Tue", rate: 78 },
  { id: "occ-wed", day: "Wed", rate: 85 },
  { id: "occ-thu", day: "Thu", rate: 88 },
  { id: "occ-fri", day: "Fri", rate: 92 },
  { id: "occ-sat", day: "Sat", rate: 95 },
  { id: "occ-sun", day: "Sun", rate: 87 },
];

// Room status summary
const roomSummary = {
  total: 100,
  occupied: 67,
  available: 29,
  maintenance: 4,
  occupancyRate: 67,
  dailyRevenue: 13780,
  avgRoomPrice: 205,
};

// Reservation summary
const reservationSummary = {
  total: 348,
  confirmed: 284,
  pending: 42,
  checkedIn: 67,
  todayCheckIns: 15,
  todayCheckOuts: 12,
  avgStayLength: 3.2,
  confirmationRate: 82,
};

// Guest summary
const guestSummary = {
  total: 1248,
  currentlyStaying: 67,
  vipMembers: 138,
  newThisMonth: 68,
  avgSatisfaction: 4.8,
  returningRate: 78,
};

// Staff summary
const staffSummary = {
  total: 48,
  onDuty: 32,
  departments: [
    { name: "Housekeeping", count: 15, onDuty: 10 },
    { name: "Front Desk", count: 8, onDuty: 6 },
    { name: "Maintenance", count: 6, onDuty: 4 },
    { name: "Management", count: 5, onDuty: 4 },
    { name: "Kitchen", count: 10, onDuty: 6 },
    { name: "Security", count: 4, onDuty: 2 },
  ],
};

// Finance summary
const financeSummary = {
  monthlyRevenue: 67000,
  monthlyCost: 33000,
  netProfit: 34000,
  profitMargin: 50.7,
  topRevenueSource: "Room Bookings",
  topCostCategory: "Staff Salaries",
};

// Feedback summary
const feedbackSummary = {
  totalReviews: 156,
  avgRating: 4.6,
  excellent: 98,
  good: 42,
  average: 12,
  poor: 4,
  responseRate: 94,
};

// Top performing room types
const roomPerformance = [
  { id: "suite", type: "Suite", revenue: 3500, occupancy: 67 },
  { id: "double", type: "Double", revenue: 5040, occupancy: 70 },
  { id: "deluxe", type: "Deluxe", revenue: 3080, occupancy: 73 },
  { id: "single", type: "Single", revenue: 2160, occupancy: 60 },
];

// Recent important activities
const recentActivities = [
  { id: "act-1", type: "reservation", message: "New reservation: Room 305 - 5 nights", time: "5 min ago", status: "success" },
  { id: "act-2", type: "maintenance", message: "Room 203 AC repair completed", time: "15 min ago", status: "info" },
  { id: "act-3", type: "feedback", message: "5-star review from John Smith", time: "25 min ago", status: "success" },
  { id: "act-4", type: "alert", message: "3 rooms need immediate cleaning", time: "1 hour ago", status: "warning" },
  { id: "act-5", type: "finance", message: "Monthly utilities payment processed", time: "2 hours ago", status: "info" },
];

// Booking sources overview
const bookingSourcesOverview = [
  { id: "src-1", source: "Website", bookings: 145, revenue: 28000 },
  { id: "src-2", source: "Booking.com", bookings: 98, revenue: 19500 },
  { id: "src-3", source: "Expedia", bookings: 62, revenue: 12000 },
  { id: "src-4", source: "Walk-in", bookings: 28, revenue: 5200 },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Dashboard Overview</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Complete summary of hotel operations and performance metrics
        </p>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue (Month)"
          value={`$${(financeSummary.monthlyRevenue / 1000).toFixed(0)}K`}
          change="+8% from last month"
          changeType="positive"
          icon={DollarSign}
          iconColor="text-green-600 dark:text-green-500"
          iconBg="bg-green-100 dark:bg-green-900/30"
        />
        <StatCard
          title="Occupancy Rate"
          value={`${roomSummary.occupancyRate}%`}
          change="+5% from last week"
          changeType="positive"
          icon={DoorOpen}
          iconColor="text-blue-600 dark:text-blue-500"
          iconBg="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatCard
          title="Total Guests"
          value={guestSummary.total}
          change={`${guestSummary.currentlyStaying} currently staying`}
          changeType="positive"
          icon={Users}
          iconColor="text-purple-600 dark:text-purple-500"
          iconBg="bg-purple-100 dark:bg-purple-900/30"
        />
        <StatCard
          title="Net Profit (Month)"
          value={`$${(financeSummary.netProfit / 1000).toFixed(0)}K`}
          change={`${financeSummary.profitMargin.toFixed(1)}% margin`}
          changeType="positive"
          icon={TrendingUp}
          iconColor="text-emerald-600 dark:text-emerald-500"
          iconBg="bg-emerald-100 dark:bg-emerald-900/30"
        />
      </div>

      {/* Weekly Revenue, Cost & Profit Trend */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Weekly Financial Performance
          </h2>
          <Link
            to="/finance"
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            View Details <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={weeklyRevenue}>
            <defs>
              <linearGradient id="colorRevenueOverview" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorCostOverview" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorProfitOverview" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis dataKey="day" stroke="#64748b" className="dark:stroke-slate-400" />
            <YAxis stroke="#64748b" className="dark:stroke-slate-400" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
              }}
              itemStyle={{ color: "#000" }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#22c55e"
              fillOpacity={1}
              fill="url(#colorRevenueOverview)"
              name="Revenue ($)"
            />
            <Area
              type="monotone"
              dataKey="cost"
              stroke="#ef4444"
              fillOpacity={1}
              fill="url(#colorCostOverview)"
              name="Cost ($)"
            />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorProfitOverview)"
              name="Profit ($)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Room & Reservation Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Room Management Summary */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Room Management</h2>
            <Link
              to="/rooms"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Rooms</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{roomSummary.total}</p>
              </div>
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">Occupied</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{roomSummary.occupied}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-600 dark:text-green-400">Available</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{roomSummary.available}</p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <p className="text-sm text-orange-600 dark:text-orange-400">Maintenance</p>
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{roomSummary.maintenance}</p>
              </div>
            </div>
            <div className="pt-4 border-t dark:border-slate-700">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-600 dark:text-slate-400">Daily Revenue</span>
                <span className="text-lg font-bold text-green-600 dark:text-green-400">
                  ${roomSummary.dailyRevenue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Avg. Price/Night</span>
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">${roomSummary.avgRoomPrice}</span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={occupancyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis dataKey="day" stroke="#64748b" className="dark:stroke-slate-400" fontSize={12} />
                <YAxis stroke="#64748b" className="dark:stroke-slate-400" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 3 }}
                  name="Occupancy %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Reservation Summary */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Reservations</h2>
            <Link
              to="/reservations"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-600 dark:text-blue-400">Total</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{reservationSummary.total}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-600 dark:text-green-400">Confirmed</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{reservationSummary.confirmed}</p>
              </div>
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-600 dark:text-yellow-400">Pending</p>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{reservationSummary.pending}</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-purple-600 dark:text-purple-400">Checked-in</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{reservationSummary.checkedIn}</p>
              </div>
            </div>
            <div className="pt-4 border-t dark:border-slate-700 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <ArrowDownRight className="w-4 h-4 text-green-600 dark:text-green-400" />
                  Today Check-ins
                </span>
                <span className="text-lg font-bold text-green-600 dark:text-green-400">
                  {reservationSummary.todayCheckIns}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <ArrowUpRight className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  Today Check-outs
                </span>
                <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
                  {reservationSummary.todayCheckOuts}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Avg. Stay Length</span>
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                  {reservationSummary.avgStayLength} days
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Confirmation Rate</span>
                <span className="text-lg font-bold text-purple-600 dark:text-purple-400">
                  {reservationSummary.confirmationRate}%
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Guest & Staff Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Guest Summary */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Guest Management</h2>
            <Link
              to="/guests"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">Total</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{guestSummary.total}</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                <p className="text-sm text-purple-600 dark:text-purple-400 mb-1">VIP</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{guestSummary.vipMembers}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                <p className="text-sm text-green-600 dark:text-green-400 mb-1">New</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{guestSummary.newThisMonth}</p>
              </div>
            </div>
            <div className="pt-4 border-t dark:border-slate-700 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Currently Staying</span>
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                  {guestSummary.currentlyStaying}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" fill="#eab308" />
                  Avg. Satisfaction
                </span>
                <span className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
                  {guestSummary.avgSatisfaction}/5.0
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Returning Rate</span>
                <span className="text-lg font-bold text-green-600 dark:text-green-400">{guestSummary.returningRate}%</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Staff Summary */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Staff Management</h2>
            <Link
              to="/staff"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Staff</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{staffSummary.total}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-600 dark:text-green-400">On Duty</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{staffSummary.onDuty}</p>
              </div>
            </div>
            <div className="pt-4 border-t dark:border-slate-700 space-y-2">
              {staffSummary.departments.map((dept) => (
                <div key={dept.name} className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">{dept.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{dept.count} total</span>
                    <Badge variant={dept.onDuty > 0 ? "default" : "secondary"} className="text-xs">
                      {dept.onDuty} on duty
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Finance & Feedback Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Finance Summary */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Finance Overview</h2>
            <Link
              to="/finance"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              View Details <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-600 dark:text-green-400">Monthly Revenue</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  ${(financeSummary.monthlyRevenue / 1000).toFixed(0)}K
                </p>
              </div>
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">Monthly Cost</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  ${(financeSummary.monthlyCost / 1000).toFixed(0)}K
                </p>
              </div>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">Net Profit</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                ${(financeSummary.netProfit / 1000).toFixed(0)}K
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {financeSummary.profitMargin.toFixed(1)}% Profit Margin
              </p>
            </div>
            <div className="pt-4 border-t dark:border-slate-700 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Top Revenue Source</span>
                <span className="text-sm font-bold text-green-600 dark:text-green-400">
                  {financeSummary.topRevenueSource}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Top Cost Category</span>
                <span className="text-sm font-bold text-red-600 dark:text-red-400">
                  {financeSummary.topCostCategory}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Feedback Summary */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Guest Feedback</h2>
            <Link
              to="/feedback"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="w-8 h-8 text-yellow-500" fill="#eab308" />
                <span className="text-4xl font-bold text-slate-900 dark:text-slate-100">
                  {feedbackSummary.avgRating}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Average Rating</p>
              <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                Based on {feedbackSummary.totalReviews} reviews
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-xs text-green-600 dark:text-green-400">Excellent</p>
                <p className="text-xl font-bold text-green-600 dark:text-green-400">{feedbackSummary.excellent}</p>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-xs text-blue-600 dark:text-blue-400">Good</p>
                <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{feedbackSummary.good}</p>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <p className="text-xs text-yellow-600 dark:text-yellow-400">Average</p>
                <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400">{feedbackSummary.average}</p>
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <p className="text-xs text-red-600 dark:text-red-400">Poor</p>
                <p className="text-xl font-bold text-red-600 dark:text-red-400">{feedbackSummary.poor}</p>
              </div>
            </div>
            <div className="pt-4 border-t dark:border-slate-700">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Response Rate</span>
                <span className="text-lg font-bold text-green-600 dark:text-green-400">
                  {feedbackSummary.responseRate}%
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Room Performance & Booking Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Rooms */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Room Type Performance
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={roomPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
              <XAxis dataKey="type" stroke="#64748b" className="dark:stroke-slate-400" />
              <YAxis stroke="#64748b" className="dark:stroke-slate-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue ($)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="occupancy" fill="#22c55e" name="Occupancy (%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Booking Sources */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">Booking Sources</h2>
          <div className="space-y-4">
            {bookingSourcesOverview.map((source, index) => (
              <div key={source.source}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{source.source}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600 dark:text-slate-400">{source.bookings} bookings</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      ${source.revenue.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-blue-600 dark:bg-blue-500 transition-all"
                    style={{
                      width: `${(source.revenue / 28000) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">Recent Activities</h2>
        <div className="space-y-3">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div
                className={`p-2 rounded-lg ${
                  activity.status === "success"
                    ? "bg-green-100 dark:bg-green-900/30"
                    : activity.status === "warning"
                    ? "bg-yellow-100 dark:bg-yellow-900/30"
                    : "bg-blue-100 dark:bg-blue-900/30"
                }`}
              >
                {activity.status === "success" ? (
                  <Activity className="w-4 h-4 text-green-600 dark:text-green-400" />
                ) : activity.status === "warning" ? (
                  <AlertCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                ) : (
                  <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{activity.message}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}