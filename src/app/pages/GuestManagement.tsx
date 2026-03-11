import { StatCard } from "../components/StatCard";
import { Card } from "../components/ui/card";
import { Users, UserCheck, UserPlus, Star, TrendingUp, MapPin } from "lucide-react";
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
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const guestsData = [
  {
    id: "G001",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 234-567-8901",
    visits: 5,
    totalSpent: "$4,200",
    status: "Checked-in",
    room: "205",
    loyalty: "Gold",
    lastVisit: "Mar 10, 2026",
  },
  {
    id: "G002",
    name: "Emma Wilson",
    email: "emma.wilson@email.com",
    phone: "+1 234-567-8902",
    visits: 3,
    totalSpent: "$2,100",
    status: "Reserved",
    room: "312",
    loyalty: "Silver",
    lastVisit: "Feb 15, 2026",
  },
  {
    id: "G003",
    name: "Michael Brown",
    email: "michael.brown@email.com",
    phone: "+1 234-567-8903",
    visits: 8,
    totalSpent: "$7,800",
    status: "Reserved",
    room: "108",
    loyalty: "Platinum",
    lastVisit: "Mar 5, 2026",
  },
  {
    id: "G004",
    name: "Sarah Davis",
    email: "sarah.davis@email.com",
    phone: "+1 234-567-8904",
    visits: 2,
    totalSpent: "$1,500",
    status: "Checked-in",
    room: "405",
    loyalty: "Bronze",
    lastVisit: "Mar 10, 2026",
  },
  {
    id: "G005",
    name: "James Johnson",
    email: "james.johnson@email.com",
    phone: "+1 234-567-8905",
    visits: 12,
    totalSpent: "$12,400",
    status: "Reserved",
    room: "201",
    loyalty: "Platinum",
    lastVisit: "Feb 28, 2026",
  },
  {
    id: "G006",
    name: "Lisa Anderson",
    email: "lisa.anderson@email.com",
    phone: "+1 234-567-8906",
    visits: 4,
    totalSpent: "$3,200",
    status: "Reserved",
    room: "304",
    loyalty: "Silver",
    lastVisit: "Jan 20, 2026",
  },
  {
    id: "G007",
    name: "David Martinez",
    email: "david.martinez@email.com",
    phone: "+1 234-567-8907",
    visits: 1,
    totalSpent: "$240",
    status: "Checked-out",
    room: "-",
    loyalty: "Bronze",
    lastVisit: "Mar 8, 2026",
  },
];

// Guest acquisition trend
const guestAcquisitionTrend = [
  { month: "Jan", newGuests: 42, returningGuests: 203 },
  { month: "Feb", newGuests: 38, returningGuests: 230 },
  { month: "Mar", newGuests: 56, returningGuests: 242 },
  { month: "Apr", newGuests: 48, returningGuests: 264 },
  { month: "May", newGuests: 52, returningGuests: 233 },
  { month: "Jun", newGuests: 68, returningGuests: 280 },
];

// Loyalty program distribution with revenue
const loyaltyDistribution = [
  { tier: "Bronze", count: 450, avgSpend: 850, color: "#cd7f32" },
  { tier: "Silver", count: 380, avgSpend: 1450, color: "#c0c0c0" },
  { tier: "Gold", count: 280, avgSpend: 2800, color: "#ffd700" },
  { tier: "Platinum", count: 138, avgSpend: 5200, color: "#e5e4e2" },
];

// Guest demographics by country
const guestDemographics = [
  { country: "United States", count: 580, color: "#3b82f6" },
  { country: "Canada", count: 245, color: "#10b981" },
  { country: "United Kingdom", count: 198, color: "#f59e0b" },
  { country: "Germany", count: 125, color: "#8b5cf6" },
  { country: "Others", count: 100, color: "#64748b" },
];

// Guest satisfaction scores
const satisfactionTrend = [
  { month: "Jan", score: 4.5 },
  { month: "Feb", score: 4.6 },
  { month: "Mar", score: 4.8 },
  { month: "Apr", score: 4.7 },
  { month: "May", score: 4.8 },
  { month: "Jun", score: 4.9 },
];

// Visit frequency distribution
const visitFrequency = [
  { frequency: "1 Visit", count: 450 },
  { frequency: "2-3 Visits", count: 380 },
  { frequency: "4-5 Visits", count: 245 },
  { frequency: "6-10 Visits", count: 125 },
  { frequency: "10+ Visits", count: 48 },
];

// Revenue by loyalty tier
const revenueByTier = [
  { tier: "Platinum", revenue: 71760 },
  { tier: "Gold", revenue: 78400 },
  { tier: "Silver", revenue: 55100 },
  { tier: "Bronze", revenue: 38250 },
];

const loyaltyBadgeVariant = (loyalty: string) => {
  switch (loyalty) {
    case "Platinum":
      return "default";
    case "Gold":
      return "secondary";
    case "Silver":
      return "outline";
    case "Bronze":
      return "outline";
    default:
      return "outline";
  }
};

const statusBadgeVariant = (status: string) => {
  switch (status) {
    case "Checked-in":
      return "default";
    case "Reserved":
      return "secondary";
    case "Checked-out":
      return "outline";
    default:
      return "outline";
  }
};

export function GuestManagement() {
  const totalGuests = 1248;
  const vipGuests = 138;
  const newThisMonth = 68;
  const avgSatisfaction = 4.8;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Guest Management</h1>
          <p className="text-slate-600 mt-1">Manage guest profiles, loyalty programs, and satisfaction</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <UserPlus className="w-4 h-4 mr-2" />
          Add New Guest
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Guests"
          value={totalGuests.toLocaleString()}
          change="+156 this month"
          changeType="positive"
          icon={Users}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        <StatCard
          title="Currently Staying"
          value="67"
          change="Active guests"
          changeType="positive"
          icon={UserCheck}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatCard
          title="Avg. Satisfaction"
          value={avgSatisfaction}
          change="Out of 5.0 stars"
          changeType="positive"
          icon={Star}
          iconColor="text-yellow-600"
          iconBg="bg-yellow-100"
        />
        <StatCard
          title="VIP Members"
          value={vipGuests}
          change="Platinum tier"
          changeType="neutral"
          icon={TrendingUp}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Guest Acquisition */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Guest Acquisition Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={guestAcquisitionTrend}>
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
              <Bar dataKey="newGuests" fill="#3b82f6" name="New Guests" radius={[8, 8, 0, 0]} />
              <Bar dataKey="returningGuests" fill="#22c55e" name="Returning Guests" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Satisfaction Score Trend */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Guest Satisfaction Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={satisfactionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis domain={[0, 5]} stroke="#64748b" />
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
                dataKey="score"
                stroke="#eab308"
                strokeWidth={3}
                dot={{ fill: "#eab308", r: 5 }}
                name="Satisfaction Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Guest Demographics */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Guest Demographics by Country</h2>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={guestDemographics}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ country, count }) => `${country}: ${count}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {guestDemographics.map((entry) => (
                    <Cell key={`cell-${entry.country}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Visit Frequency */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Visit Frequency Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={visitFrequency}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="frequency" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="#8b5cf6" name="Guests" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Loyalty Program Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loyalty Distribution */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Loyalty Program Members</h2>
          <div className="space-y-4">
            {loyaltyDistribution.map((tier) => (
              <div key={tier.tier} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-700">{tier.tier}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600">{tier.count} members</span>
                    <span className="text-sm font-semibold text-slate-900">Avg: ${tier.avgSpend}</span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${(tier.count / 1248) * 100}%`,
                      backgroundColor: tier.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Revenue by Tier */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Revenue by Loyalty Tier</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueByTier}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="tier" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => `$${value.toLocaleString()}`}
              />
              <Legend />
              <Bar dataKey="revenue" fill="#22c55e" name="Revenue ($)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* All Guests Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">All Guests</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Filter by Loyalty</Button>
            <Button variant="outline" size="sm">Filter by Status</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Visits</TableHead>
              <TableHead>Total Spent</TableHead>
              <TableHead>Last Visit</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Loyalty</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {guestsData.map((guest) => (
              <TableRow key={guest.id}>
                <TableCell className="font-medium">{guest.id}</TableCell>
                <TableCell>{guest.name}</TableCell>
                <TableCell>{guest.email}</TableCell>
                <TableCell>{guest.phone}</TableCell>
                <TableCell>{guest.visits}</TableCell>
                <TableCell className="font-medium text-green-600">{guest.totalSpent}</TableCell>
                <TableCell>{guest.lastVisit}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(guest.status)}>
                    {guest.status}
                  </Badge>
                </TableCell>
                <TableCell>{guest.room}</TableCell>
                <TableCell>
                  <Badge variant={loyaltyBadgeVariant(guest.loyalty)}>
                    {guest.loyalty}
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
