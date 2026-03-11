import { StatCard } from "../components/StatCard";
import { Card } from "../components/ui/card";
import { MessageSquare, Star, ThumbsUp, TrendingUp } from "lucide-react";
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
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const feedbackData = [
  {
    id: "FB001",
    guest: "John Smith",
    room: "205",
    rating: 5,
    date: "2026-03-06",
    comment: "Excellent service and very clean rooms. Highly recommend!",
    category: "Service",
    status: "Reviewed",
  },
  {
    id: "FB002",
    guest: "Emma Wilson",
    room: "312",
    rating: 4,
    date: "2026-03-05",
    comment: "Great stay overall, but wifi could be faster.",
    category: "Facilities",
    status: "Reviewed",
  },
  {
    id: "FB003",
    guest: "Michael Brown",
    room: "108",
    rating: 5,
    date: "2026-03-05",
    comment: "Amazing experience! Staff was very friendly and helpful.",
    category: "Service",
    status: "Reviewed",
  },
  {
    id: "FB004",
    guest: "Sarah Davis",
    room: "405",
    rating: 3,
    date: "2026-03-04",
    comment: "Room was nice but checkout process took too long.",
    category: "Process",
    status: "Pending",
  },
  {
    id: "FB005",
    guest: "David Martinez",
    room: "115",
    rating: 5,
    date: "2026-03-03",
    comment: "Perfect location and wonderful breakfast!",
    category: "Food",
    status: "Reviewed",
  },
  {
    id: "FB006",
    guest: "Anna Taylor",
    room: "220",
    rating: 4,
    date: "2026-03-02",
    comment: "Good value for money. Would stay again.",
    category: "Overall",
    status: "Reviewed",
  },
  {
    id: "FB007",
    guest: "Robert Wilson",
    room: "308",
    rating: 2,
    date: "2026-03-01",
    comment: "Room was not as clean as expected.",
    category: "Cleanliness",
    status: "Pending",
  },
];

const ratingDistribution = [
  { rating: "5 Stars", count: 82 },
  { rating: "4 Stars", count: 54 },
  { rating: "3 Stars", count: 15 },
  { rating: "2 Stars", count: 4 },
  { rating: "1 Star", count: 1 },
];

const categoryDistribution = [
  { category: "Service", count: 45 },
  { category: "Facilities", count: 32 },
  { category: "Cleanliness", count: 28 },
  { category: "Food", count: 25 },
  { category: "Overall", count: 26 },
];

const renderStars = (rating: number) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"
          }`}
        />
      ))}
    </div>
  );
};

const statusBadgeVariant = (status: string) => {
  switch (status) {
    case "Reviewed":
      return "default";
    case "Pending":
      return "outline";
    default:
      return "outline";
  }
};

export function Feedback() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Feedback</h1>
          <p className="text-slate-600 mt-1">Guest reviews and satisfaction ratings</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <MessageSquare className="w-4 h-4 mr-2" />
          View All Reviews
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Reviews"
          value="156"
          change="+24 this month"
          changeType="positive"
          icon={MessageSquare}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        <StatCard
          title="Average Rating"
          value="4.8"
          change="Out of 5.0"
          changeType="positive"
          icon={Star}
          iconColor="text-yellow-600"
          iconBg="bg-yellow-100"
        />
        <StatCard
          title="Positive Reviews"
          value="136"
          change="87% satisfaction"
          changeType="positive"
          icon={ThumbsUp}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatCard
          title="Trending"
          value="+15%"
          change="Rating improvement"
          changeType="positive"
          icon={TrendingUp}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rating Distribution */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Rating Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ratingDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="rating" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="#eab308" name="Reviews" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Feedback by Category */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Feedback by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="#3b82f6" name="Feedback Count" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Feedback Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Recent Feedback</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Filter</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Guest</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Comment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {feedbackData.map((feedback) => (
              <TableRow key={feedback.id}>
                <TableCell className="font-medium">{feedback.id}</TableCell>
                <TableCell>{feedback.guest}</TableCell>
                <TableCell>{feedback.room}</TableCell>
                <TableCell>{renderStars(feedback.rating)}</TableCell>
                <TableCell>{feedback.date}</TableCell>
                <TableCell>
                  <Badge variant="outline">{feedback.category}</Badge>
                </TableCell>
                <TableCell className="max-w-xs truncate">{feedback.comment}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(feedback.status)}>
                    {feedback.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
