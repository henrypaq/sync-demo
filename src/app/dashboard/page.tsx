'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { LucideIcon } from 'lucide-react';
import {
  Clock, 
  TrendingUp, 
  Users, 
  Phone,
  Calendar,
  Star,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Zap,
  UserCheck,
  BarChart3,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { mockJobs } from '@/data/mock-data';

const kpiStats = [
  {
    title: "Today's Jobs",
    value: "8",
    change: "+2 from yesterday",
    icon: Calendar,
    iconColor: "text-white",
    iconBg: "bg-blue-500",
    sparkline: { color: "bg-blue-400/80", bars: [48, 32, 54, 26, 42] }
  },
  {
    title: "Active Calls",
    value: "12",
    change: "+5 from yesterday",
    icon: Phone,
    iconColor: "text-white",
    iconBg: "bg-green-500",
    sparkline: { color: "bg-green-400/80", bars: [30, 52, 38, 60, 44] }
  },
  {
    title: "Revenue Today",
    value: "$2,340",
    change: "+15% from yesterday",
    icon: DollarSign,
    iconColor: "text-white",
    iconBg: "bg-fuchsia-500",
    sparkline: { color: "bg-fuchsia-400/80", bars: [62, 46, 72, 58, 66] }
  },
  {
    title: "Customer Rating",
    value: "4.9",
    change: "+0.2 from last week",
    icon: Star,
    iconColor: "text-white",
    iconBg: "bg-yellow-500",
    sparkline: { color: "bg-yellow-300/80", bars: [36, 44, 30, 52, 40] }
  }
];

const smartSuggestions = [
  {
    title: "Follow up with Sarah about kitchen sink repair",
    description: "Job completed yesterday, time to check satisfaction",
    priority: "high",
    cta: "Send Message"
  },
  {
    title: "Schedule maintenance for Tom's HVAC system",
    description: "6-month checkup due next week",
    priority: "medium",
    cta: "Schedule"
  },
  {
    title: "Update pricing for emergency plumbing calls",
    description: "Market rates have increased by 8%",
    priority: "low",
    cta: "Update"
  },
  {
    title: "Review weekend availability",
    description: "High demand expected for Saturday calls",
    priority: "medium",
    cta: "Check Schedule"
  },
  {
    title: "Prepare quote for Elmwood Property",
    description: "Finalize estimate for panel inspection follow-up",
    priority: "medium",
    cta: "Prepare"
  },
  {
    title: "Upload site photos for recent jobs",
    description: "Add inspection images to booking records",
    priority: "low",
    cta: "Upload"
  }
];

const todaysCalls = [
  { id: 1, customer: "Sarah Johnson", time: "9:15 AM", duration: "3:24", status: "completed" },
  { id: 2, customer: "Mike Chen", time: "10:30 AM", duration: "2:45", status: "completed" },
  { id: 3, customer: "Lisa Davis", time: "11:45 AM", duration: "4:12", status: "completed" },
  { id: 4, customer: "Robert Wilson", time: "1:20 PM", duration: "1:56", status: "missed" },
  { id: 5, customer: "Emma Brown", time: "2:15 PM", duration: "3:08", status: "completed" },
  { id: 6, customer: "David Lee", time: "3:30 PM", duration: "2:15", status: "completed" },
  { id: 7, customer: "Jennifer Martinez", time: "4:15 PM", duration: "1:42", status: "completed" },
  { id: 8, customer: "Thomas Anderson", time: "5:00 PM", duration: "3:33", status: "completed" },
  { id: 9, customer: "Amanda Foster", time: "6:30 PM", duration: "2:28", status: "missed" },
  { id: 10, customer: "Kevin Brown", time: "7:15 PM", duration: "4:05", status: "completed" },
  { id: 11, customer: "Rachel Green", time: "8:00 PM", duration: "1:55", status: "completed" },
  { id: 12, customer: "Mark Taylor", time: "8:45 PM", duration: "2:40", status: "completed" }
];

const todaysNewJobs = [
  { id: 1, customer: "John Smith", service: "Plumbing Repair", time: "9:00 AM", price: "$150" },
  { id: 2, customer: "Mary Johnson", service: "Drain Cleaning", time: "10:30 AM", price: "$120" },
  { id: 3, customer: "David Lee", service: "Pipe Installation", time: "11:45 AM", price: "$280" },
  { id: 4, customer: "Sarah Wilson", service: "Leak Repair", time: "2:00 PM", price: "$95" },
  { id: 5, customer: "Michael Brown", service: "Toilet Repair", time: "3:15 PM", price: "$85" },
  { id: 6, customer: "Jennifer Davis", service: "Sink Installation", time: "4:30 PM", price: "$220" },
  { id: 7, customer: "Robert Garcia", service: "Water Heater Service", time: "5:45 PM", price: "$175" },
  { id: 8, customer: "Lisa Martinez", service: "Faucet Replacement", time: "6:00 PM", price: "$110" },
  { id: 9, customer: "James Wilson", service: "Pipe Unclogging", time: "7:15 PM", price: "$95" },
  { id: 10, customer: "Amanda Taylor", service: "Bathroom Renovation", time: "8:30 PM", price: "$450" },
  { id: 11, customer: "Christopher Lee", service: "Kitchen Sink Repair", time: "9:00 PM", price: "$125" },
  { id: 12, customer: "Michelle White", service: "Emergency Repair", time: "10:15 PM", price: "$200" }
];

const automationLog = [
  { id: 1, action: "AI booked job for Sarah at 10:45 AM", time: "10:45 AM" },
  { id: 2, action: "Follow-up text sent to Tom (Job #2456)", time: "10:30 AM" },
  { id: 3, action: "Invoice auto-generated for Mike (Job #2455)", time: "10:15 AM" },
  { id: 4, action: "Reminder sent to Lisa for tomorrow's appointment", time: "9:45 AM" },
  { id: 5, action: "Customer feedback request sent to John", time: "9:30 AM" }
];

const jobAssignmentData = [
  { name: "Henry", jobs: 4, color: "bg-blue-500" },
  { name: "Mike", jobs: 3, color: "bg-green-500" },
  { name: "Sarah", jobs: 2, color: "bg-purple-500" },
  { name: "Tom", jobs: 1, color: "bg-orange-500" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const baseListCardClasses =
  'bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/60 flex flex-col min-h-[280px] hover:shadow-xl transition-all duration-300';
const baseListContentClasses =
  'px-4 pb-4 pt-0 overflow-y-auto max-h-64 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent';
const baseListInnerWrapperClasses = 'flex flex-col gap-2 pb-1';
const baseListItemClasses =
  'p-4 cursor-pointer transition-all duration-200 border border-gray-200/70 bg-white/85 hover:bg-white hover:border-gray-300 hover:shadow-md rounded-xl';

type InfoListCardProps = {
  title: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  children: ReactNode;
};

const InfoListCard = ({ title, icon: Icon, iconBg, iconColor, children }: InfoListCardProps) => (
  <Card className={baseListCardClasses}>
    <CardHeader className="pb-0">
      <div className="flex items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-[16px] font-semibold">
          <div className={`flex h-10 w-10 items-center justify-center rounded-full ${iconBg}`}>
            <Icon className={`h-6 w-6 ${iconColor}`} />
          </div>
          <span className="text-gray-900">{title}</span>
        </CardTitle>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:text-gray-700 hover:border-gray-300"
          aria-label={`${title} options`}
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
    </CardHeader>
    <CardContent className={baseListContentClasses}>
      <div className={baseListInnerWrapperClasses}>{children}</div>
    </CardContent>
  </Card>
);

type ListItemProps = {
  children: ReactNode;
  isHighlighted?: boolean;
};

const ListItem = ({ children, isHighlighted }: ListItemProps) => (
  <div
    className={`${baseListItemClasses} ${isHighlighted ? 'bg-gray-100 border border-gray-400 shadow-sm' : ''}`}
  >
    {children}
  </div>
);

export default function DashboardPage() {
  return (
    <div className="px-6 md:px-8 pt-1 pb-6 min-h-[calc(100vh-88px)] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-[28px] font-bold text-gray-900 mb-1 tracking-[-0.02em]">Welcome back, Henry</h1>
          <p className="text-[14px] font-normal text-gray-600/80">Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 border border-gray-400 rounded-full">
            <span className="text-xs text-gray-500">Connected to Booking Koala</span>
            <img 
              src="/unnamed-2.png" 
              alt="Booking Koala" 
              className="w-6 h-6 rounded-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Modular Grid Layout */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-12 gap-2 pb-2 grid-flow-row-dense"
      >
        {/* KPI Stats Row - Full Width */}
        <motion.div variants={itemVariants} className="col-span-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-1">
            {kpiStats.map((stat) => (
              <Card
                key={stat.title}
                className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/60 hover:shadow-xl transition-all duration-300"
              >
        <CardContent className="px-5 py-3 h-full relative overflow-hidden">
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full shadow-md ${stat.iconBg}`}
                      >
                        <stat.icon className={`h-7 w-7 ${stat.iconColor}`} />
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">
                        {stat.title}
                      </p>
                    </div>
                    <div className="pt-4">
                      <p className="text-[34px] font-semibold stat-value numeric leading-tight text-gray-900">
                        {stat.value}
                      </p>
                      <p className="text-xs mt-2 font-medium numeric text-gray-500">
                        {stat.change}
                      </p>
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-[18%] flex items-end gap-2.5">
                    {stat.sparkline.bars.map((height, index) => (
                      <span
                        key={index}
                        className={`${stat.sparkline.color} rounded-full`}
                        style={{
                          width: `${[14, 12, 16, 10, 13][index % 5]}px`,
                          height: `${height * 1.2}px`,
                          opacity: 0.9 - index * 0.05
                        }}
                      ></span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Smart Suggestions - Large Box */}
        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-6">
          <Card className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/60 h-full flex flex-col hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-1">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-[20px] font-bold">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fuchsia-500">
                    <Lightbulb className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-gray-900">Smart Suggestions</span>
                </CardTitle>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:text-gray-700 hover:border-gray-300"
                  aria-label="Smart suggestions options"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </CardHeader>
            <CardContent className="p-5 pt-0 flex-1 overflow-y-auto">
              <div className="space-y-3">
                {smartSuggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl border border-gray-300 bg-white/85 hover:bg-white hover:border-gray-400 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 text-sm mb-2">{suggestion.title}</h4>
                        <p className="text-xs text-gray-600 mb-3 leading-relaxed">{suggestion.description}</p>
                        <Badge 
                          variant="outline" 
                          className={`text-xs font-medium ${
                            suggestion.priority === 'high' ? 'border-red-300 text-red-700 bg-red-50' :
                            suggestion.priority === 'medium' ? 'border-yellow-300 text-yellow-700 bg-yellow-50' :
                            'border-blue-300 text-blue-700 bg-blue-50'
                          }`}
                        >
                          {suggestion.priority}
                        </Badge>
                      </div>
                      <Button
                        size="sm"
                        className="ml-4 rounded-full px-4 bg-blue-500 text-white hover:bg-blue-600 shadow-md"
                      >
                        {suggestion.cta}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Lists + Job Assignment */}
        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-6 flex flex-col gap-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            <InfoListCard title="Today's Calls" icon={Phone} iconBg="bg-green-500" iconColor="text-white">
              {todaysCalls.slice(0, 6).map((call, index) => (
                <ListItem key={call.id} isHighlighted={index === 0}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gray-100 to-gray-200 shadow-sm">
                      <Phone className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <h4 className="font-medium text-gray-900 truncate text-sm">{call.customer}</h4>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                              call.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {call.status}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 font-medium numeric">{call.time}</span>
                      </div>
                      <div className="flex items-center gap-3 pt-1">
                        <span className="text-xs text-gray-500 numeric">{call.duration}</span>
                      </div>
                    </div>
                  </div>
                </ListItem>
              ))}
            </InfoListCard>

            <InfoListCard title="New Jobs Today" icon={Calendar} iconBg="bg-blue-500" iconColor="text-white">
              {todaysNewJobs.slice(0, 6).map((job, index) => (
                <ListItem key={job.id} isHighlighted={index === 0}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gray-100 to-gray-200 shadow-sm">
                      <Calendar className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <h4 className="font-medium text-gray-900 truncate text-sm">{job.customer}</h4>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            pending
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 font-medium numeric">{job.time}</span>
                      </div>
                      <div className="flex items-center gap-3 pt-1 text-xs text-gray-500">
                        <span className="numeric">{job.service}</span>
                        <span>•</span>
                        <span className="font-medium numeric">{job.price}</span>
                      </div>
                    </div>
                  </div>
                </ListItem>
              ))}
            </InfoListCard>
          </div>

          <Card className="bg-white/90 backdrop-blur-md rounded-2xl shadow-md border border-gray-200/60">
            <CardHeader className="pb-0">
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500">
                  <BarChart3 className="h-5 w-5 text-white" />
                </div>
                <span className="text-gray-900 font-semibold">Job Assignment Load</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-4 pt-0">
              <div className="space-y-3">
                {jobAssignmentData.map((plumber) => (
                  <div key={plumber.name} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${plumber.color}`}></div>
                      <div>
                        <span className="text-sm font-medium text-gray-900">{plumber.name}</span>
                        <p className="text-xs text-gray-500">Active jobs</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-28 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${plumber.color}`}
                          style={{ width: `${(plumber.jobs / 4) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600 w-10 text-right numeric">{plumber.jobs}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Task Automation Log */}
        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-6">
          <Card className="bg-white/80 backdrop-blur-md rounded-2xl shadow-md border-gray-200/50 h-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-gray-900 font-semibold">Task Automation Log</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <div className="space-y-2">
                {automationLog.map((log) => (
                  <div key={log.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{log.action}</p>
                    </div>
                    <p className="text-xs text-gray-500">{log.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-6">
          <Card className="bg-white/80 backdrop-blur-md rounded-2xl shadow-md border-gray-200/50 h-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <span className="text-gray-900 font-semibold">Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <div className="space-y-2">
                {[
                  { id: 1, action: 'Job #2458 completed by Sarah', time: '2:15 PM' },
                  { id: 2, action: 'New customer inquiry received', time: '1:45 PM' },
                  { id: 3, action: 'Invoice sent to Mike (Job #2455)', time: '1:30 PM' },
                  { id: 4, action: 'Follow-up call scheduled for Tom', time: '12:00 PM' },
                  { id: 5, action: 'Job #2457 assigned to Henry', time: '11:30 AM' },
                ].map((activity) => (
                  <div key={activity.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.action}</p>
                    </div>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </motion.div>
    </div>
  );
}