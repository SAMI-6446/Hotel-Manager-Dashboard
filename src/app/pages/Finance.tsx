import { StatCard } from "../components/StatCard";
import { Card } from "../components/ui/card";
import { DollarSign, TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";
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
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

// Daily Revenue and Cost Data
const dailyFinancialData = [
  { day: "Mon", revenue: 2300, cost: 1100 },
  { day: "Tue", revenue: 2100, cost: 1050 },
  { day: "Wed", revenue: 2500, cost: 1200 },
  { day: "Thu", revenue: 2800, cost: 1300 },
  { day: "Fri", revenue: 3200, cost: 1400 },
  { day: "Sat", revenue: 3500, cost: 1500 },
  { day: "Sun", revenue: 3100, cost: 1350 },
];

// Monthly Revenue and Cost Trend
const monthlyFinancialData = [
  { month: "Jan", revenue: 45000, cost: 28000, profit: 17000 },
  { month: "Feb", revenue: 52000, cost: 30000, profit: 22000 },
  { month: "Mar", revenue: 48000, cost: 29000, profit: 19000 },
  { month: "Apr", revenue: 61000, cost: 32000, profit: 29000 },
  { month: "May", revenue: 55000, cost: 31000, profit: 24000 },
  { month: "Jun", revenue: 67000, cost: 33000, profit: 34000 },
];

// Profit Sources (Revenue Categories)
const profitSources = [
  { category: "Room Bookings", amount: 48000, percentage: 72, color: "#3b82f6" },
  { category: "Restaurant & Bar", amount: 8500, percentage: 13, color: "#10b981" },
  { category: "Events & Conferences", amount: 6200, percentage: 9, color: "#f59e0b" },
  { category: "Spa & Wellness", amount: 2800, percentage: 4, color: "#8b5cf6" },
  { category: "Other Services", amount: 1500, percentage: 2, color: "#ec4899" },
];

// Cost Categories
const costCategories = [
  { category: "Staff Salaries", amount: 15000, percentage: 45, color: "#ef4444", change: "+2%" },
  { category: "Utilities", amount: 6500, percentage: 20, color: "#f59e0b", change: "+5%" },
  { category: "Maintenance", amount: 4200, percentage: 13, color: "#8b5cf6", change: "-3%" },
  { category: "Supplies", amount: 3800, percentage: 12, color: "#06b6d4", change: "+1%" },
  { category: "Marketing", amount: 2000, percentage: 6, color: "#ec4899", change: "+8%" },
  { category: "Other Expenses", amount: 1500, percentage: 4, color: "#64748b", change: "0%" },
];

// Recent Transactions
const transactionsData = [
  {
    id: "TXN001",
    date: "2026-03-06",
    time: "14:30",
    type: "Revenue",
    category: "Room Booking",
    guest: "John Smith",
    description: "Room 205 - 5 nights",
    amount: "$900",
    method: "Credit Card",
    status: "Completed",
  },
  {
    id: "TXN002",
    date: "2026-03-06",
    time: "13:15",
    type: "Cost",
    category: "Utilities",
    guest: "-",
    description: "Electricity Bill - March",
    amount: "$2,100",
    method: "Bank Transfer",
    status: "Completed",
  },
  {
    id: "TXN003",
    date: "2026-03-06",
    time: "11:20",
    type: "Revenue",
    category: "Restaurant",
    guest: "Emma Wilson",
    description: "Dining - Room 312",
    amount: "$145",
    method: "Room Charge",
    status: "Completed",
  },
  {
    id: "TXN004",
    date: "2026-03-05",
    time: "16:45",
    type: "Cost",
    category: "Supplies",
    guest: "-",
    description: "Housekeeping Supplies",
    amount: "$380",
    method: "Cash",
    status: "Completed",
  },
  {
    id: "TXN005",
    date: "2026-03-05",
    time: "15:30",
    type: "Revenue",
    category: "Room Booking",
    guest: "Sarah Davis",
    description: "Room 405 - 4 nights",
    amount: "$1,120",
    method: "Credit Card",
    status: "Completed",
  },
  {
    id: "TXN006",
    date: "2026-03-05",
    time: "10:00",
    type: "Cost",
    category: "Maintenance",
    guest: "-",
    description: "AC Repair - Room 203",
    amount: "$450",
    method: "Debit Card",
    status: "Completed",
  },
  {
    id: "TXN007",
    date: "2026-03-04",
    time: "18:20",
    type: "Revenue",
    category: "Events",
    guest: "Tech Corp",
    description: "Conference Room Booking",
    amount: "$1,800",
    method: "Bank Transfer",
    status: "Pending",
  },
  {
    id: "TXN008",
    date: "2026-03-04",
    time: "09:15",
    type: "Cost",
    category: "Marketing",
    guest: "-",
    description: "Social Media Advertising",
    amount: "$320",
    method: "Credit Card",
    status: "Completed",
  },
];

// Daily profit/loss comparison
const dailyComparison = [
  { day: "Mon", profit: 1200, loss: 0 },
  { day: "Tue", profit: 1050, loss: 0 },
  { day: "Wed", profit: 1300, loss: 0 },
  { day: "Thu", profit: 1500, loss: 0 },
  { day: "Fri", profit: 1800, loss: 0 },
  { day: "Sat", profit: 2000, loss: 0 },
  { day: "Sun", profit: 1750, loss: 0 },
];

const statusBadgeVariant = (status: string) => {
  switch (status) {
    case "Completed":
      return "default";
    case "Pending":
      return "outline";
    case "Failed":
      return "destructive";
    default:
      return "outline";
  }
};

const typeBadgeVariant = (type: string) => {
  return type === "Revenue" ? "default" : "secondary";
};

export function Finance() {
  const totalRevenue = 67000;
  const totalCost = 33000;
  const totalProfit = totalRevenue - totalCost;
  const profitMargin = ((totalProfit / totalRevenue) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Finance & Accounting</h1>
          <p className="text-slate-600 mt-1">Detailed financial analysis and transaction tracking</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-slate-300">
            <TrendingUp className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <DollarSign className="w-4 h-4 mr-2" />
            New Transaction
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`$${(totalRevenue / 1000).toFixed(0)}K`}
          change="+8% from last month"
          changeType="positive"
          icon={DollarSign}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatCard
          title="Total Costs"
          value={`$${(totalCost / 1000).toFixed(0)}K`}
          change="+3% from last month"
          changeType="neutral"
          icon={TrendingDown}
          iconColor="text-red-600"
          iconBg="bg-red-100"
        />
        <StatCard
          title="Net Profit"
          value={`$${(totalProfit / 1000).toFixed(0)}K`}
          change="+12% from last month"
          changeType="positive"
          icon={TrendingUp}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        <StatCard
          title="Profit Margin"
          value={`${profitMargin}%`}
          change="Excellent performance"
          changeType="positive"
          icon={Wallet}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
      </div>

      {/* Daily Revenue vs Cost */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Daily Revenue vs Cost (This Week)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={dailyFinancialData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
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
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#22c55e"
              fillOpacity={1}
              fill="url(#colorRevenue)"
              name="Revenue ($)"
            />
            <Area
              type="monotone"
              dataKey="cost"
              stroke="#ef4444"
              fillOpacity={1}
              fill="url(#colorCost)"
              name="Cost ($)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Monthly Trends */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Monthly Financial Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyFinancialData}>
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
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ fill: "#22c55e", r: 4 }}
              name="Revenue ($)"
            />
            <Line
              type="monotone"
              dataKey="cost"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ fill: "#ef4444", r: 4 }}
              name="Cost ($)"
            />
            <Line
              type="monotone"
              dataKey="profit"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", r: 4 }}
              name="Profit ($)"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Profit Sources and Cost Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Sources */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Revenue Sources (This Month)</h2>
          <div className="space-y-4">
            {profitSources.map((source) => (
              <div key={source.category} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-700">{source.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">${source.amount.toLocaleString()}</span>
                    <span className="text-xs text-slate-500">({source.percentage}%)</span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${source.percentage}%`,
                      backgroundColor: source.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-slate-200">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-slate-900">Total Revenue</span>
              <span className="text-lg font-bold text-green-600">
                ${profitSources.reduce((sum, s) => sum + s.amount, 0).toLocaleString()}
              </span>
            </div>
          </div>
        </Card>

        {/* Cost Breakdown */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Cost Breakdown (This Month)</h2>
          <div className="space-y-4">
            {costCategories.map((cost) => (
              <div key={cost.category} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-700">{cost.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">${cost.amount.toLocaleString()}</span>
                    <Badge variant={cost.change.startsWith('+') ? "secondary" : cost.change.startsWith('-') ? "default" : "outline"} className="text-xs">
                      {cost.change}
                    </Badge>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${cost.percentage}%`,
                      backgroundColor: cost.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-slate-200">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-slate-900">Total Costs</span>
              <span className="text-lg font-bold text-red-600">
                ${costCategories.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Daily Profit Trend */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Daily Profit (This Week)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={dailyComparison}>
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
            <Bar dataKey="profit" fill="#3b82f6" name="Profit ($)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* All Transactions */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">All Transactions</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Filter by Date</Button>
            <Button variant="outline" size="sm">Filter by Type</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Guest/Vendor</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactionsData.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-medium">{transaction.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{transaction.date}</span>
                    <span className="text-xs text-slate-500">{transaction.time}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={typeBadgeVariant(transaction.type)}>
                    {transaction.type === "Revenue" ? (
                      <ArrowUpRight className="w-3 h-3 mr-1" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3 mr-1" />
                    )}
                    {transaction.type}
                  </Badge>
                </TableCell>
                <TableCell>{transaction.category}</TableCell>
                <TableCell>{transaction.description}</TableCell>
                <TableCell>{transaction.guest}</TableCell>
                <TableCell className={`font-medium ${transaction.type === 'Revenue' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.amount}
                </TableCell>
                <TableCell>{transaction.method}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(transaction.status)}>
                    {transaction.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
