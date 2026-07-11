import { motion } from "framer-motion";
import {
  FileText,
  TrendingUp,
  Award,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import Card from "../components/ui/Card";
import CircularScore from "../components/ui/CircularScore";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const statsCards = [
  {
    title: "Total Resumes",
    value: "24",
    change: "+12%",
    trend: "up",
    icon: FileText,
    color: "bg-blue-50 text-blue-600 dark:bg-blue-900/20",
  },
  {
    title: "Average ATS Score",
    value: "78%",
    change: "+5%",
    trend: "up",
    icon: TrendingUp,
    color: "bg-green-50 text-green-600 dark:bg-green-900/20",
  },
  {
    title: "Best Score",
    value: "94%",
    change: "+2%",
    trend: "up",
    icon: Award,
    color: "bg-purple-50 text-purple-600 dark:bg-purple-900/20",
  },
  {
    title: "Recent Activity",
    value: "3 today",
    change: "-1",
    trend: "down",
    icon: Clock,
    color: "bg-orange-50 text-orange-600 dark:bg-orange-900/20",
  },
];

const atsBreakdown = [
  { name: "Skills", value: 35, color: "#2563eb" },
  { name: "Experience", value: 30, color: "#3b82f6" },
  { name: "Education", value: 20, color: "#60a5fa" },
  { name: "Formatting", value: 15, color: "#93c5fd" },
];

const skillsMatch = [
  { skill: "JavaScript", match: 90 },
  { skill: "React", match: 85 },
  { skill: "TypeScript", match: 75 },
  { skill: "Node.js", match: 70 },
  { skill: "Python", match: 60 },
  { skill: "AWS", match: 45 },
];

const improvementTrend = [
  { month: "Jan", score: 65 },
  { month: "Feb", score: 68 },
  { month: "Mar", score: 72 },
  { month: "Apr", score: 75 },
  { month: "May", score: 78 },
  { month: "Jun", score: 82 },
];

const recentAnalyses = [
  { name: "Senior_Frontend_Dev.pdf", date: "2024-06-28", score: 89, status: "Analyzed" },
  { name: "Full_Stack_2024.pdf", date: "2024-06-27", score: 76, status: "Analyzed" },
  { name: "React_Developer.pdf", date: "2024-06-25", score: 92, status: "Analyzed" },
  { name: "Software_Engineer.pdf", date: "2024-06-22", score: 71, status: "Analyzed" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-secondary-500 mt-1">Overview of your resume analyses</p>
      </div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statsCards.map((stat) => (
          <motion.div key={stat.title} variants={itemVariants}>
            <Card className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-secondary-500">{stat.title}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="w-3 h-3 text-green-500" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 text-red-500" />
                  )}
                  <span className={`text-xs ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ATS Breakdown */}
        <Card>
          <h3 className="font-semibold mb-4">ATS Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={atsBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {atsBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            {atsBreakdown.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-secondary-500">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Skills Match */}
        <Card>
          <h3 className="font-semibold mb-4">Skills Match</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillsMatch} layout="vertical" margin={{ left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="skill" type="category" width={80} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="match" fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Improvement Trend */}
        <Card>
          <h3 className="font-semibold mb-4">Improvement Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={improvementTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ fill: "#2563eb", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Analyses Table */}
      <Card>
        <h3 className="font-semibold mb-4">Recent Analyses</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">Resume</th>
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">Upload Date</th>
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">ATS Score</th>
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAnalyses.map((analysis) => (
                <tr
                  key={analysis.name}
                  className="border-b border-border last:border-0 hover:bg-secondary-50 dark:hover:bg-secondary-800/30 transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium">{analysis.name}</td>
                  <td className="py-3 px-4 text-sm text-secondary-500">{analysis.date}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-secondary-200 dark:bg-secondary-700 rounded-full h-1.5">
                        <div
                          className="bg-primary-500 h-1.5 rounded-full"
                          style={{ width: `${analysis.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{analysis.score}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                      {analysis.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
