'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter, 
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  User,
  DollarSign,
  Wrench,
  CheckCircle,
  AlertCircle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Clock,
  Droplet,
  Zap,
  Sparkles,
  Wind
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockJobs } from '@/data/mock-data';
import { useDemo } from '@/contexts/DemoContext';
import { usePathname } from 'next/navigation';

export default function JobsPage() {
  // Fixed date for screen recordings: Friday, November 14, 2025
  const fixedToday = new Date('2025-11-14');
  const pathname = usePathname();
  const { isDemoEnabled, hasShownJobAnimation, markJobAnimationShown } = useDemo();
  
  const [selectedJob, setSelectedJob] = useState<typeof mockJobs[0] | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentWeek, setCurrentWeek] = useState(new Date('2025-11-14'));
  const [showJobOverview, setShowJobOverview] = useState(false);
  const [overviewJob, setOverviewJob] = useState(null);
  const [jobs, setJobs] = useState(mockJobs);
  const [showNewJob, setShowNewJob] = useState(false);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

  const parseDateParts = (isoString: string) => {
    const [datePart = '1970-01-01'] = isoString.split('T');
    const [yearStr = '1970', monthStr = '01', dayStr = '01'] = datePart.split('-');
    return {
      year: Number(yearStr),
      month: Math.max(1, Number(monthStr)),
      day: Number(dayStr),
    };
  };

  const parseTimeParts = (isoString: string) => {
    const [, timePart = '00:00:00'] = isoString.split('T');
    const [hourStr = '0', minuteStr = '0'] = timePart.split(':');
    return {
      hour: Number(hourStr),
      minute: Number(minuteStr),
    };
  };

  const minutesToTimeString = (totalMinutes: number) => {
    const minutesInDay = 24 * 60;
    const normalized = ((totalMinutes % minutesInDay) + minutesInDay) % minutesInDay;
    let hours = Math.floor(normalized / 60);
    const minutes = normalized % 60;
    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    if (hours === 0) hours = 12;
    return `${hours}:${minutes.toString().padStart(2, '0')} ${period}`;
  };

  const getStartMinutes = (isoString: string) => {
    const { hour, minute } = parseTimeParts(isoString);
    return hour * 60 + minute;
  };

  const formatDateLabel = (isoString: string) => {
    const { year, month, day } = parseDateParts(isoString);
    const monthName = monthNames[Math.min(monthNames.length - 1, Math.max(0, month - 1))];
    return `${monthName} ${day}, ${year}`;
  };

  const getDateKey = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  const formatTimeLabel = (isoString: string) => minutesToTimeString(getStartMinutes(isoString));

  const formatTimeRange = (isoString: string, durationMinutes: number) => {
    const startMinutes = getStartMinutes(isoString);
    return `${minutesToTimeString(startMinutes)} – ${minutesToTimeString(startMinutes + durationMinutes)}`;
  };

  useEffect(() => {
    setJobs(mockJobs);
  }, [mockJobs]);

  // Get recent jobs sorted by status priority then by date (most recent first)
  // In demo mode, prioritize Henry Paquin's job first
  const recentJobs = [...jobs].sort((a, b) => {
    // Demo mode: Henry Paquin's job always first
    if (isDemoEnabled && showNewJob) {
      if (a.id === '55' && a.customer.name === 'Henry Paquin') return -1;
      if (b.id === '55' && b.customer.name === 'Henry Paquin') return 1;
    }
    // Priority order: needs-confirmation first, then by date
    if (a.status === 'needs-confirmation' && b.status !== 'needs-confirmation') return -1;
    if (b.status === 'needs-confirmation' && a.status !== 'needs-confirmation') return 1;
    return new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime();
  }).slice(0, 15);

  // Auto-select first job from recent jobs list on page load
  useEffect(() => {
    if (recentJobs.length > 0 && !selectedJob) {
      setSelectedJob(recentJobs[0]);
    }
  }, [jobs]);

  // Demo mode: Show animated entry for new job
  useEffect(() => {
    if (isDemoEnabled && pathname === '/jobs' && !hasShownJobAnimation) {
      // Wait a moment then show the animation
      const timer = setTimeout(() => {
        setShowNewJob(true);
        markJobAnimationShown();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isDemoEnabled, pathname, hasShownJobAnimation, markJobAnimationShown]);

  // Get jobs for current week
  const getWeekJobs = () => {
    const startOfWeek = new Date(currentWeek);
    startOfWeek.setDate(currentWeek.getDate() - currentWeek.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    return jobs.filter(job => {
      const jobDate = new Date(job.scheduledDate);
      return jobDate >= startOfWeek && jobDate <= endOfWeek;
    });
  };

  const weekJobs = getWeekJobs();

  // Get week days
  const getWeekDays = () => {
    const startOfWeek = new Date(currentWeek);
    startOfWeek.setDate(currentWeek.getDate() - currentWeek.getDay());
    const days = [];
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const weekDays = getWeekDays();

  // Navigate weeks
  const navigateWeek = (direction: 'prev' | 'next') => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeek(newWeek);
  };

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'plumbing':
        return <Droplet className="h-4 w-4 text-gray-600" />;
      case 'electrical':
        return <Zap className="h-4 w-4 text-gray-600" />;
      case 'cleaning':
        return <Sparkles className="h-4 w-4 text-gray-600" />;
      case 'hvac':
        return <Wind className="h-4 w-4 text-gray-600" />;
      default:
        return <Wrench className="h-4 w-4 text-gray-600" />;
    }
  };

  const formatStatus = (status: string) => {
    if (status === 'pending') return 'upcoming';
    return status.replace('-', ' ');
  };

  return (
    <div className="px-6 md:px-8 pt-1 pb-1 h-[calc(100vh-104px)] min-h-[calc(100vh-104px)] overflow-hidden">
      <div className="grid grid-cols-12 gap-4 h-full">
        {/* Left Panel - Recent Jobs */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="col-span-12 lg:col-span-4 h-full min-h-0"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-md border-gray-200/50 overflow-hidden h-full flex flex-col">
            {/* Header - Only show when not in job overview */}
            {!showJobOverview && (
              <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-[20px] font-bold text-gray-900 tracking-[-0.015em]">Recent Jobs</h3>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {recentJobs.length} new jobs today
                        </Badge>
                      </div>
                    </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input 
                    placeholder="Search jobs..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-12 bg-gray-50 border border-gray-300 rounded-full h-10 focus:bg-white focus:border-gray-400 focus:ring-1 focus:ring-gray-300 transition-all duration-200"
                  />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="ghost" 
                        className="absolute right-1 top-1/2 -translate-y-1/2 bg-transparent hover:bg-gray-200 rounded-lg px-2 py-1 h-7 text-xs text-gray-500"
                      >
                        <Filter className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 bg-white/95 backdrop-blur-sm border-gray-200/50 shadow-lg">
                      <DropdownMenuItem onClick={() => setStatusFilter('all')}>All Jobs</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter('pending')}>Pending</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter('in-progress')}>In Progress</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter('completed')}>Completed</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            )}

            {/* Recent Jobs List or Job Overview */}
            <div className="flex-1 overflow-y-auto min-h-0 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              {showJobOverview && overviewJob ? (
                <div className="p-5 space-y-4">
                  {/* Back Button */}
                  <button
                    onClick={() => setShowJobOverview(false)}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to Jobs List</span>
                  </button>

                  {/* Job Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[20px] font-bold text-gray-900 tracking-[-0.015em]">{overviewJob.title}</h2>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        overviewJob.status === 'completed' ? 'bg-green-100 text-green-800' :
                        overviewJob.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                        overviewJob.status === 'needs-confirmation' ? 'bg-purple-100 text-purple-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {formatStatus(overviewJob.status)}
                      </span>
                    </div>
                    <Button size="icon" variant="outline" className="rounded-full h-8 w-8">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Button>
                  </div>

                  {/* Job Overview */}
                  <div className="space-y-4">
                    {/* Status & Job Overview */}
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">Job Status</span>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            overviewJob.status === 'completed' ? 'bg-green-100 text-green-800' :
                            overviewJob.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                            overviewJob.status === 'needs-confirmation' ? 'bg-purple-100 text-purple-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {formatStatus(overviewJob.status)}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">Service Type</span>
                          <span className="text-sm font-medium text-gray-900 capitalize">{overviewJob.service}</span>
                        </div>
                      </div>

                      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{formatTimeLabel(overviewJob.scheduledDate)}</p>
                            <p className="text-xs text-gray-600">{formatDateLabel(overviewJob.scheduledDate)}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-medium text-gray-600 numeric">{overviewJob.estimatedDuration} min</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Job Summary */}
                    <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                      <h3 className="font-medium text-gray-900 text-lg">Job Summary</h3>

                      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <p className="text-gray-700 leading-relaxed text-sm">
                          {overviewJob.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600">Customer</span>
                            <span className="text-sm text-gray-900">{overviewJob.customer.name}</span>
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600">Quote Value</span>
                            <span className="text-sm font-bold text-gray-900 numeric">${overviewJob.price}</span>
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600">Phone</span>
                            <span className="text-sm font-medium text-gray-900">{overviewJob.customer.phone}</span>
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600">Technician</span>
                            <span className="text-sm font-medium text-gray-900">{overviewJob.technician?.name || 'Unassigned'}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-600">Address</span>
                        <span className="text-sm font-medium text-gray-900 text-right">{overviewJob.customer.address}</span>
                      </div>
                    </div>

                    {/* Notes */}
                    {overviewJob.notes && overviewJob.notes.length > 0 && (
                      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                        <div className="mb-3">
                          <span className="text-sm font-medium text-gray-600">Notes</span>
                        </div>
                        <div className="space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-4">
                          {overviewJob.notes.map((note, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                              <p className="text-sm text-gray-700 leading-relaxed">{note}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Customer Uploads */}
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                      <div className="mb-3">
                        <span className="text-sm font-medium text-gray-600">Customer Uploads</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {overviewJob.customerUploads && overviewJob.customerUploads.length > 0 ? (
                          overviewJob.customerUploads.map((upload, index) => (
                            <div key={index} className="aspect-square bg-gray-200 rounded-lg overflow-hidden border border-gray-200">
                              <img src={upload} alt={`Customer upload ${index + 1}`} className="w-full h-full object-cover" />
                            </div>
                          ))
                        ) : (
                          <>
                            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                              <div className="text-center">
                                <div className="w-8 h-8 bg-gray-300 rounded mx-auto mb-2"></div>
                                <span className="text-xs text-gray-500">No uploads</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Recommended Actions */}
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                      <div className="mb-3">
                        <span className="text-sm font-medium text-gray-600">Recommended Actions</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">Order supplies</p>
                              <p className="text-xs text-gray-500">Order cleaning supplies</p>
                            </div>
                          </div>
                          <Button size="sm" className="bg-white text-gray-900 border border-gray-300 hover:bg-gray-100 rounded-full px-5 py-2">
                            Order
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">Contact customer</p>
                              <p className="text-xs text-gray-500">Reach out to customer</p>
                            </div>
                          </div>
                          <Button size="sm" className="bg-white text-gray-900 border border-gray-300 hover:bg-gray-100 rounded-full px-5 py-2">
                            Contact
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">Plan travel route</p>
                              <p className="text-xs text-gray-500">Optimize travel route</p>
                            </div>
                          </div>
                          <Button size="sm" className="bg-white text-gray-900 border border-gray-300 hover:bg-gray-100 rounded-full px-5 py-2">
                            Plan
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentJobs.map((job, index) => {
                    // Check if this is the demo job
                    const isDemoNewJob = isDemoEnabled && showNewJob && job.id === '55' && job.customer.name === 'Henry Paquin';
                    
                    return (
                    <motion.div 
                      key={job.id} 
                      layout
                      className="px-3"
                      initial={isDemoNewJob ? { opacity: 0, x: -100, y: -20 } : false}
                      animate={isDemoNewJob ? { opacity: 1, x: 0, y: 0 } : {}}
                      transition={isDemoNewJob ? { 
                        duration: 0.6, 
                        ease: "easeOut",
                        type: "spring",
                        stiffness: 300,
                        damping: 25
                      } : {
                        layout: { duration: 0.4, ease: "easeOut" }
                      }}
                    >
                      <div
                        onClick={() => setSelectedJob(job)}
                        onDoubleClick={() => {
                          setOverviewJob(job);
                          setShowJobOverview(true);
                        }}
                        className={`cursor-pointer transition-all duration-200 rounded-2xl ${
                          selectedJob?.id === job.id
                            ? 'bg-gray-100 border-2 border-blue-500 shadow-sm'
                            : 'border border-transparent hover:bg-gray-100 hover:border-gray-300 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex items-start gap-4 p-5">
                        {/* Service Icon */}
                        <div className="relative flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-sm">
                            {getServiceIcon(job.service)}
                          </div>
                        </div>

                        {/* Job Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 mb-2.5">
                            <div className="flex-1 min-w-0 flex items-center gap-2.5 flex-wrap">
                              <h4 className="font-semibold text-gray-900 text-base leading-tight break-words">{job.title}</h4>
                              {/* Job status tag */}
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${
                                job.status === 'completed' ? 'bg-green-100 text-green-800' :
                                job.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                                job.status === 'needs-confirmation' ? 'bg-purple-100 text-purple-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {formatStatus(job.status)}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500 font-medium numeric flex-shrink-0 whitespace-nowrap">{formatDateLabel(job.scheduledDate)}</span>
                          </div>
                          <p className="text-sm text-gray-600 truncate mb-3">{job.customer.name}</p>
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="text-sm text-gray-500 numeric">{job.estimatedDuration}min</span>
                            <span className="text-sm text-gray-500">•</span>
                            <span className="text-sm text-gray-500 numeric">${job.price}</span>
                            <span className="text-sm text-gray-500">•</span>
                            <span className="text-sm text-gray-500 numeric">{formatTimeLabel(job.scheduledDate)}</span>
                          </div>
                        </div>
                        </div>
                      </div>
                    </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Panel - Weekly Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="col-span-12 lg:col-span-8 h-full min-h-0"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-md border-gray-200/50 overflow-hidden h-full flex flex-col">
            {/* Calendar Header */}
            <div className="p-4 border-b border-gray-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h3 className="text-[20px] font-bold text-gray-900 tracking-[-0.015em]">Weekly Schedule</h3>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigateWeek('prev')}
                      className="p-1 h-8 w-8"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-medium text-gray-700 min-w-[120px] text-center numeric">
                      {weekDays[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {weekDays[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigateWeek('next')}
                      className="p-1 h-8 w-8"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 border border-gray-400 rounded-full">
                  <span className="text-xs text-gray-500">Connected to Google Calendar</span>
                  <img 
                    src="/google.png" 
                    alt="Google Calendar" 
                    className="w-5 h-5"
                  />
                </div>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 p-4 flex flex-col">
              {/* Day/Date Headers - Above the grid */}
              <div className="flex mb-4">
                <div className="w-16"></div> {/* Fixed width for time column */}
                <div className="flex-1 flex">
                  {weekDays.map((day, index) => (
                    <div key={index} className="flex-1 text-center">
                      <div className="text-xs font-medium text-gray-500 mb-1 uppercase tracking-[0.08em]">
                        {day.toLocaleDateString('en-US', { weekday: 'short' })}
                      </div>
                      <div className={`text-sm font-semibold numeric ${
                        day.toDateString() === fixedToday.toDateString() 
                          ? 'text-red-600 bg-red-100 rounded-full w-6 h-6 flex items-center justify-center mx-auto' 
                          : 'text-gray-900'
                      }`}>
                        {day.getDate()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Calendar Grid */}
              <div className="flex flex-1 overflow-hidden">
                {/* Time Labels Column - Fixed width, scrollable */}
                <div className="w-16 flex flex-col overflow-y-auto overflow-x-hidden">
                  <div style={{ minHeight: '896px', height: 'max-content' }}>
                    {Array.from({ length: 14 }, (_, i) => (
                      <div key={i} className="h-16 flex items-start justify-end pr-2 pt-1">
                        <span className="text-xs text-gray-500 font-medium numeric">
                          {(i + 8).toString().padStart(2, '0')}:00
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calendar Grid with Jobs - Flexible width */}
                <div className="flex-1 relative overflow-y-auto overflow-x-hidden">
                  <div className="relative" style={{ minHeight: '896px', height: 'max-content' }}>
                    {/* Vertical Grid Lines */}
                    {Array.from({ length: 8 }, (_, i) => (
                      <div key={`v-${i}`} className="absolute top-0 bottom-0 border-r border-gray-300" style={{ left: `${i * (100/7)}%` }}></div>
                    ))}
                    
                    {/* Horizontal Grid Lines - aligned with times */}
                    {Array.from({ length: 14 }, (_, i) => (
                      <div key={`h-${i}`} className="absolute left-0 right-0 border-b border-gray-300" style={{ top: `${i * 64}px` }}></div>
                    ))}
                    
                    {/* Jobs positioned by time */}
                    {weekJobs.map((job) => {
                      const jobDateKey = job.scheduledDate.split('T')[0];
                      const dayIndex = weekDays.findIndex(day => getDateKey(day) === jobDateKey);
                      if (dayIndex === -1) return null;
                      
                      const startMinutesFromMidnight = getStartMinutes(job.scheduledDate);
                      const topPosition = ((startMinutesFromMidnight - 8 * 60) * (64 / 60)); // 64px per hour, aligned with grid
                      const durationHeight = Math.max((job.estimatedDuration / 60) * 64, 48);
                      const timeRangeLabel = formatTimeRange(job.scheduledDate, job.estimatedDuration);
                      
                      // Check if this is the demo job
                      const isDemoNewJob = isDemoEnabled && showNewJob && job.id === '55' && job.customer.name === 'Henry Paquin';
                      
                      return (
                        <motion.div
                          key={job.id}
                          layout
                          onClick={() => setSelectedJob(job)}
                          className={`absolute rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-lg z-20 overflow-hidden ${
                            job.status === 'completed' ? 'bg-emerald-100/90 border-emerald-300 shadow-[0_4px_12px_rgba(16,185,129,0.12)]' :
                            job.status === 'in-progress' ? 'bg-blue-100/90 border border-blue-300 shadow-[0_4px_12px_rgba(59,130,246,0.12)]' :
                            job.status === 'needs-confirmation' ? 'bg-purple-100/90 border-purple-300 shadow-[0_4px_12px_rgba(168,85,247,0.12)]' :
                            'bg-amber-100/90 border border-amber-300 shadow-[0_4px_12px_rgba(245,158,11,0.12)]'
                          }`}
                          initial={isDemoNewJob ? { opacity: 0, scale: 0.8, y: -20 } : false}
                          animate={isDemoNewJob ? { opacity: 1, scale: 1, y: 0 } : {}}
                          transition={isDemoNewJob ? { 
                            duration: 0.6, 
                            ease: "easeOut",
                            type: "spring",
                            stiffness: 200,
                            damping: 20
                          } : {
                            layout: { duration: 0.4, ease: "easeOut" }
                          }}
                          style={{
                            left: `${(dayIndex * 100 / 7)}%`,
                            width: `${100 / 7}%`,
                            top: `${topPosition}px`,
                            height: `${durationHeight}px`,
                            minHeight: '48px'
                          }}
                        >
                          <div className="flex flex-col h-full">
                            <div className="flex-1 min-w-0 space-y-2 pb-2 p-3">
                              <div className="flex-1 min-w-0">
                                <div className="text-[13px] font-semibold leading-tight truncate text-slate-900">{job.title}</div>
                                <div className="text-xs truncate text-slate-600">{job.customer.name}</div>
                              </div>
                              <div className="text-xs numeric text-slate-500">
                                {timeRangeLabel}
                              </div>
                            </div>
                            {job.status === 'needs-confirmation' && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Update job status to pending
                                  setJobs(prevJobs => 
                                    prevJobs.map(j => 
                                      j.id === job.id ? { ...j, status: 'pending' as const } : j
                                    )
                                  );
                                  // Update the selected job if it's the one being confirmed
                                  if (selectedJob?.id === job.id) {
                                    setSelectedJob({ ...job, status: 'pending' as const });
                                  }
                                }}
                                className="m-3 px-3 py-1 bg-purple-600 text-white text-xs rounded-full hover:bg-purple-700 transition-colors self-start"
                              >
                                Confirm
                              </button>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}