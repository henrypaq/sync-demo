'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Phone, 
  PhoneCall, 
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Clock,
  User,
  Filter,
  ChevronDown,
  Play,
  Download,
  MessageSquare
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockCalls } from '@/data/mock-data';
import { useDemo } from '@/contexts/DemoContext';
import { usePathname } from 'next/navigation';

export default function CallsPage() {
  const pathname = usePathname();
  const { isDemoEnabled, hasShownCallAnimation, markCallAnimationShown } = useDemo();
  const [selectedCall, setSelectedCall] = useState(mockCalls[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'summary' | 'transcript'>('summary');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [displayedTranscript, setDisplayedTranscript] = useState('');
  const [showNewCall, setShowNewCall] = useState(false);

  // Default transcript for calls without transcript field
  const defaultTranscript = `Agent: Hi, thanks for calling Montreal Electrical. How can I help you?

⸻

Customer: [Call transcript not available]`;

  // Initialize transcript when call is selected
  useEffect(() => {
    if (selectedCall) {
      const transcript = selectedCall.transcript || defaultTranscript;
      setDisplayedTranscript(transcript);
    }
  }, [selectedCall]);

  // Demo mode: Show animated entry for new call
  useEffect(() => {
    if (isDemoEnabled && pathname === '/calls') {
      if (!hasShownCallAnimation) {
        // Reset showNewCall first
        setShowNewCall(false);
        // Wait a moment then show the animation
        const timer = setTimeout(() => {
          setShowNewCall(true);
          markCallAnimationShown();
        }, 300);
        return () => clearTimeout(timer);
      } else {
        // If animation was already shown, still show the call but without animation
        setShowNewCall(true);
      }
    } else if (!isDemoEnabled) {
      setShowNewCall(false);
    }
  }, [isDemoEnabled, pathname, hasShownCallAnimation, markCallAnimationShown]);

  const filteredCalls = mockCalls.filter(call => {
    const matchesSearch = call.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         call.customer.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || call.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort calls: In demo mode, put the new call first when animation is ready
  const sortedCalls = isDemoEnabled && showNewCall
    ? [...filteredCalls].sort((a, b) => {
        if (a.id === 'call-henry-tiles') return -1;
        if (b.id === 'call-henry-tiles') return 1;
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      })
    : [...filteredCalls].sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );

  // Audio playback logic
  const handleAudioToggle = () => {
    if (isAudioPlaying) {
      // Pause audio playback
      setIsAudioPlaying(false);
    } else {
      // Start audio playback simulation
      setIsAudioPlaying(true);
      setCurrentTime(0);
      setDisplayedTranscript('');
    }
  };

  // Format time for display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Audio playback simulation with smooth progress
  useEffect(() => {
    let animationFrameId: number;
    let startTime: number;
    let lastUpdateTime: number;

    if (isAudioPlaying) {
      startTime = performance.now() - (currentTime * 1000);
      lastUpdateTime = performance.now();

      const updateProgress = () => {
        const now = performance.now();
        const elapsed = (now - startTime) / 1000;
        
        // Only update if enough time has passed to avoid micro-stutters
        if (now - lastUpdateTime >= 16) { // ~60fps
          if (elapsed >= selectedCall.duration) {
            setIsAudioPlaying(false);
            setCurrentTime(selectedCall.duration);
            const transcript = selectedCall.transcript || defaultTranscript;
            setDisplayedTranscript(transcript);
          } else {
            setCurrentTime(elapsed);
            lastUpdateTime = now;
          }
        }
        
        if (isAudioPlaying) {
          animationFrameId = requestAnimationFrame(updateProgress);
        }
      };

      animationFrameId = requestAnimationFrame(updateProgress);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isAudioPlaying, selectedCall.duration]);

  // Smooth transcript typing animation
  useEffect(() => {
    let typingTimeoutId: NodeJS.Timeout;

    if (isAudioPlaying && currentTime > 0) {
      const transcript = selectedCall.transcript || defaultTranscript;
      const transcriptProgress = Math.min(currentTime / selectedCall.duration, 1);
      const targetLength = Math.floor(transcript.length * transcriptProgress);
      
      const typeNextCharacter = (currentLength: number) => {
        if (currentLength < targetLength && currentLength < transcript.length) {
          setDisplayedTranscript(transcript.slice(0, currentLength + 1));
          typingTimeoutId = setTimeout(() => typeNextCharacter(currentLength + 1), 50);
        }
      };

      if (displayedTranscript.length < targetLength) {
        typeNextCharacter(displayedTranscript.length);
      }
    }

    return () => {
      if (typingTimeoutId) {
        clearTimeout(typingTimeoutId);
      }
    };
  }, [isAudioPlaying, currentTime, selectedCall.duration]);

  const getCallIcon = (type: string, status: string) => {
    if (status === 'missed') {
      return <PhoneMissed className="h-4 w-4 text-red-600" />;
    }
    return type === 'incoming' ? 
      <PhoneIncoming className="h-4 w-4 text-green-600" /> : 
      <PhoneOutgoing className="h-4 w-4 text-blue-600" />;
  };

  const formatDuration = (seconds: number) => {
    if (seconds === 0) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    // Use consistent date formatting to avoid hydration mismatch
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  };

  return (
    <div className="px-6 md:px-8 pt-1 pb-1 h-[calc(100vh-104px)] min-h-[calc(100vh-104px)] overflow-hidden">
              <div className="grid grid-cols-12 gap-4 h-full">
        {/* Left Panel - Call List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="col-span-12 lg:col-span-3 h-full min-h-0"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-md border-gray-200/50 h-full flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[20px] font-bold text-gray-900 tracking-[-0.015em]">Recent Calls</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {filteredCalls.length} calls logged
                  </Badge>
                  <Button size="icon" variant="outline" className="rounded-full h-9 w-9">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input 
                          placeholder="Search calls..." 
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-12 bg-gray-50 border border-gray-300 rounded-full h-10 focus:bg-white focus:border-gray-400 focus:ring-1 focus:ring-gray-300 transition-all duration-200"
                        />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-transparent hover:bg-gray-200 rounded-lg px-2 py-1 h-8 text-xs text-gray-500"
                    >
                      <Filter className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-white/95 backdrop-blur-sm border-gray-200/50 shadow-lg">
                    <DropdownMenuItem 
                      onClick={() => setStatusFilter('all')}
                      className={statusFilter === 'all' ? 'text-purple-600 font-medium' : ''}
                    >
                      All Calls
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => setStatusFilter('answered')}
                      className={statusFilter === 'answered' ? 'text-purple-600 font-medium' : ''}
                    >
                      Answered
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => setStatusFilter('missed')}
                      className={statusFilter === 'missed' ? 'text-purple-600 font-medium' : ''}
                    >
                      Missed
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => setStatusFilter('voicemail')}
                      className={statusFilter === 'voicemail' ? 'text-purple-600 font-medium' : ''}
                    >
                      Voicemail
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto min-h-0 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                      {sortedCalls.map((call, index) => {
                        const isNew = new Date(call.timestamp).getTime() > (Date.now() - 24 * 60 * 60 * 1000); // New if within 24 hours
                        const callPurpose = call.purpose || (index % 3 === 0 ? 'new booking' : index % 3 === 1 ? 'inquiry' : 'customer question');
                        const getCallPurposeColor = (purpose: string) => {
                          switch (purpose) {
                            case 'new booking': return 'bg-green-100 text-green-800';
                            case 'inquiry': return 'bg-blue-100 text-blue-800';
                            case 'customer question': return 'bg-purple-100 text-purple-800';
                            default: return 'bg-gray-100 text-gray-800';
                          }
                        };
                        
                        // Check if this is the demo call
                        const isDemoNewCall = isDemoEnabled && showNewCall && call.id === 'call-henry-tiles';
                        
                        return (
                          <motion.div 
                            key={call.id} 
                            layout
                            className="px-3 py-1"
                            initial={isDemoNewCall ? { opacity: 0, x: -100, y: -20 } : false}
                            animate={isDemoNewCall ? { opacity: 1, x: 0, y: 0 } : {}}
                            transition={isDemoNewCall ? { 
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
                              onClick={() => setSelectedCall(call)}
                              className={`rounded-2xl cursor-pointer transition-all duration-200 ${
                                selectedCall.id === call.id
                                  ? 'bg-gray-100 border-2 border-blue-500 shadow-sm'
                                  : 'border border-transparent hover:bg-gray-100 hover:border-gray-300 hover:shadow-sm'
                              }`}
                            >
                              <div className="flex items-center gap-3 p-4">
                                {/* Profile Picture */}
                                <div className="relative">
                                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-sm">
                                    <User className="h-6 w-6 text-gray-500" />
                                  </div>
                                  {(isNew || isDemoNewCall) && (
                                    <motion.div 
                                      className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white"
                                      initial={isDemoNewCall ? { scale: 0 } : false}
                                      animate={isDemoNewCall ? { scale: [0, 1.2, 1] } : {}}
                                      transition={isDemoNewCall ? { duration: 0.6, delay: 0.3 } : {}}
                                    >
                                      <div className="w-full h-full bg-blue-500 rounded-full animate-pulse"></div>
                                    </motion.div>
                                  )}
                                </div>
                                
                                {/* Contact Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2 mb-2">
                                    <div className="flex flex-col flex-1 min-w-0">
                                      <div className="flex items-center gap-3">
                                        <h4 className="font-semibold text-gray-900 text-base truncate">{call.customer.name}</h4>
                                      </div>
                                      <p className="text-sm text-gray-600 truncate">{call.customer.phone}</p>
                                    </div>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 whitespace-nowrap flex-shrink-0">
                                      {formatTimestamp(call.timestamp)}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span
                                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCallPurposeColor(callPurpose)}`}
                                    >
                                      {callPurpose}
                                    </span>
                                    <div className="flex items-center gap-3">
                                      <span className="text-sm text-gray-500 numeric">{formatDuration(call.duration)}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                          );
                      })}
                    </div>
          </div>
        </motion.div>

        {/* Middle Panel - Call Transcript */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="col-span-12 lg:col-span-6 h-full min-h-0"
        >
          <div className="h-full bg-white/80 backdrop-blur-md rounded-2xl shadow-md border-gray-200/50 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{selectedCall.customer.name}</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{selectedCall.status}</span>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-600 numeric">{formatTimestamp(selectedCall.timestamp)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1.5">
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`rounded-full px-4 py-1 text-xs transition-all duration-200 ${viewMode === 'summary' ? 'bg-blue-500 shadow-sm text-white hover:bg-blue-600 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                            onClick={() => {
                              setViewMode('summary');
                              setIsAudioPlaying(false);
                            }}
                          >
                            Summary
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`rounded-full px-4 py-1 text-xs transition-all duration-200 ${viewMode === 'transcript' ? 'bg-blue-500 shadow-sm text-white hover:bg-blue-600 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                            onClick={() => {
                              setViewMode('transcript');
                              setIsAudioPlaying(false);
                            }}
                          >
                            Transcript
                          </Button>
                        </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`rounded-full w-8 h-8 ${isAudioPlaying ? 'bg-blue-500 hover:bg-blue-600' : 'bg-blue-500 hover:bg-blue-600'}`}
                    onClick={handleAudioToggle}
                  >
                    <PhoneCall className={`h-4 w-4 text-white`} />
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Search Bar - Fixed (only for transcript view) */}
            {viewMode === 'transcript' && !isAudioPlaying && (
              <div className="p-4 border-b border-gray-200 flex-shrink-0">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input 
                    placeholder="Search on transcription" 
                    className="pl-10 pr-12 bg-gray-50 border border-gray-300 rounded-full h-10 focus:bg-white focus:border-gray-400 focus:ring-1 focus:ring-gray-300 transition-all duration-200"
                  />
                  <Button 
                    variant="ghost" 
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-transparent hover:bg-gray-200 rounded-lg px-2 py-1 h-8 text-xs text-gray-500"
                  >
                    <Filter className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            )}
            
            {/* Call Content */}
            <div className="flex-1 overflow-y-auto min-h-0 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              {viewMode === 'summary' && !isAudioPlaying ? (
                <div className="p-5 space-y-4">
                    {/* Status & Appointment Overview */}
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">Appointment Status</span>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            Needs Confirmation
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">Service Type</span>
                          <span className="text-sm font-medium text-gray-900">Electrical</span>
                        </div>
                      </div>

                      <div className="rounded-lg border border-purple-200 bg-purple-50 p-4 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">Monday, November 17th at 2:00 PM</p>
                            <p className="text-xs text-gray-600">Outlet sparking repair - awaiting customer photo upload</p>
                          </div>
                          <div className="text-right">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                              Pending
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-gray-900 text-lg">Summary</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-600">Sentiment</span>
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <p className="text-gray-700 leading-relaxed">
                          Customer reported an electrical outlet sparking issue. Outlet sparks when plugging in devices, started yesterday and happens every time the outlet is used. 
                          Customer noticed dark discoloration on one corner of the outlet plate. Appointment scheduled for Monday, November 17th at 2:00 PM. 
                          Customer will upload photos of the outlet and surrounding area via text message link to help confirm the issue before the visit.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600">Quotable</span>
                            <span className="text-sm font-medium text-green-600">Yes</span>
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600">Quote Value</span>
                            <span className="text-sm font-bold text-gray-900">$180</span>
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <span className="text-sm font-medium text-gray-600">Keywords</span>
                          <div className="mt-2 flex flex-wrap gap-1">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">outlet sparking</span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">electrical</span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">discoloration</span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Monday</span>
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600">Service Type</span>
                            <span className="text-sm font-medium text-gray-900">Electrical</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Key Quotes */}
                    <div className="rounded-lg border border-gray-200 bg-white p-4">
                      <div className="mb-3">
                        <span className="text-sm font-medium text-gray-600">Key Quotes</span>
                      </div>
                      <div className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700 leading-relaxed">"I'm having an issue with one of my outlets. It keeps sparking when I plug something in"</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700 leading-relaxed">"The plate looks a little dark on one corner"</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700 leading-relaxed">"I want to make sure our technician arrives fully prepared, so can I send you a text message with a link where you can upload a few photos of the outlet and the surrounding area."</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700 leading-relaxed">"Monday at two works"</p>
                        </div>
                      </div>
                    </div>
                  </div>
              ) : isAudioPlaying ? (
                /* Audio Recording UI */
                <div className="h-full flex flex-col p-4">
                  {/* Audio Player */}
                  <div className="flex-1 flex items-start justify-center pt-4">
                    <div className="w-full max-w-4xl">
                      {/* Clean Audio Player */}
                      <div className="bg-white rounded-full p-4 shadow-sm border border-gray-300 flex items-center gap-3">
                        {/* Play Button */}
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="bg-green-600 hover:bg-green-700 rounded-full w-12 h-12 p-0"
                          onClick={handleAudioToggle}
                        >
                          <PhoneCall className="h-6 w-6 text-white" />
                        </Button>
                        
                        {/* Progress Bar */}
                        <div className="flex-1 flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-1 relative">
                            <div 
                              className="bg-green-600 h-1 rounded-full"
                              style={{ width: `${(currentTime / selectedCall.duration) * 100}%` }}
                            ></div>
                            <div 
                              className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-green-600 rounded-full border-2 border-white shadow-sm"
                              style={{ left: `${(currentTime / selectedCall.duration) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 font-mono">
                            {formatTime(currentTime)} / {formatTime(selectedCall.duration)}
                          </span>
                        </div>
                        
                        {/* Playback Speed */}
                        <span className="text-sm text-green-600 font-medium">1x</span>
                      </div>

                      {/* Real-time Transcript */}
                      <div className="mt-6">
                        <h4 className="font-medium text-gray-900 mb-4 flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                          Live Transcript
                        </h4>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 min-h-[400px]">
                          <div className="text-gray-700 leading-relaxed">
                            {displayedTranscript}
                            {isAudioPlaying && (
                              <span className="inline-block w-2 h-5 bg-blue-500 ml-1 animate-pulse"></span>
                            )}
                          </div>
                          {!isAudioPlaying && displayedTranscript.length === 0 && (
                            <div className="text-gray-500 text-center py-8">
                              Transcript will appear here when call is selected
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Transcript View */
                <div className="px-6 py-4 space-y-6">
                    {/* Transcript Content */}
                    <div className="space-y-4">
                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">00:01</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            📞 "Hi! This is Montreal Cleaners Inc., how may I help you today?"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">00:08</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Hi, I'm looking to get my <span className="border-b-2 border-green-500 pb-0.5">kitchen tiles</span> cleaned — they've gotten kind of <span className="border-b-2 border-green-500 pb-0.5">dull</span> and I think they need a <span className="border-b-2 border-green-500 pb-0.5">deep clean</span>."
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">00:15</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Of course, I can help with that! May I get your name, please?"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">00:22</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Sure, it's Henry."
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">00:28</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Thanks, Henry. Are you looking for a one-time tile deep cleaning or recurring maintenance?"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">00:35</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Just a one-time deep clean for now."
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">00:42</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Got it. We have availability this Wednesday at 2 PM — would that work for you?"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">00:49</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Hmm, not really. Could we do something later in the day?"
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">00:56</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "No problem! We can do Wednesday at 5:30 PM instead — would that be better?"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">01:03</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Yes, that works."
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">01:08</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Perfect. Before confirming, could I get the service address?"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">01:15</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Yeah, it's 4123 Rue Saint-Denis, Montreal."
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">01:22</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Thanks! One last thing — do you know what kind of tile you have? Ceramic, stone, or porcelain?"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">01:29</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "I'm actually not sure."
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">01:36</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "No worries at all — I'll send you a quick link by text so you can upload a photo of your tiles. Our team will review it and confirm the right cleaning method before your appointment."
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">01:43</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Okay, great."
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">01:50</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Awesome! You're all set for Wednesday at 5:30 PM. You'll get a confirmation text shortly, along with the upload link. Thanks for choosing Montreal Cleaners Inc. — we'll see you soon!"
                          </p>
                        </div>
                      </div>

                      {/* Henry */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                            <div>
                              <div className="text-green-500 font-medium text-sm">Henry</div>
                              <div className="text-gray-500 text-xs">01:57</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "Thanks a lot!"
                          </p>
                        </div>
                      </div>

                      {/* Receptionist */}
                      <div className="flex">
                        <div className="w-32 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="text-blue-500 font-medium text-sm">Receptionist</div>
                              <div className="text-gray-500 text-xs">02:04</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            "My pleasure! Have a great day."
                          </p>
                        </div>
                      </div>
                    </div>

                    
                    {/* End of Transcript Indicator */}
                    <div className="text-center pt-4">
                      <div className="inline-flex items-center gap-2 text-gray-400 text-sm">
                        <div className="w-8 h-px bg-gray-300"></div>
                        <span>This call ended at {new Date(selectedCall.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} on {new Date(selectedCall.timestamp).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        <div className="w-8 h-px bg-gray-300"></div>
                      </div>
                    </div>
                </div>
              )}
            </div>
            
          </div>
        </motion.div>

        {/* Right Panel - Call Actions & Notes */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="col-span-12 lg:col-span-3 h-full min-h-0"
        >
          <div className="h-full bg-white/80 backdrop-blur-md rounded-2xl shadow-md border-gray-200/50 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-gray-900">Quick Actions</h3>
            </div>
            <div className="flex-1 overflow-y-auto min-h-0 p-3 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              <div className="space-y-3">
                <Button className="w-full bg-blue-500 hover:bg-blue-600 rounded-full py-2.5">
                  Add Job to Schedule
                </Button>
                <Button variant="outline" className="w-full rounded-full py-2.5">
                  Send SMS
                </Button>
                <Button variant="outline" className="w-full rounded-full py-2.5">
                  Order Supplies
                </Button>
                <Button variant="outline" className="w-full rounded-full py-2.5">
                  Schedule Callback
                </Button>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Customer Uploads</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedCall.id === 'call-henry-tiles' ? (
                    <>
                      <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden border border-gray-200">
                        <img src="/images-2.jpeg" alt="Outlet photo 1" className="w-full h-full object-cover" />
                      </div>
                      <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden border border-gray-200">
                        <img src="/44927872aafc2602cf85cafc302cb4ffcc2e4bcd.jpeg" alt="Outlet photo 2" className="w-full h-full object-cover" />
                      </div>
                      <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden border border-gray-200">
                        <img src="/vv113tzizla51.jpg" alt="Outlet photo 3" className="w-full h-full object-cover" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="aspect-square bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-8 h-8 bg-gray-300 rounded mx-auto mb-2"></div>
                          <span className="text-xs text-gray-500">No uploads</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Suggested Actions</h4>
                <div className="space-y-2">
                  <Button variant="ghost" size="sm" className="w-full justify-start text-left h-auto py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Confirm appointment</p>
                        <p className="text-xs text-gray-500">Awaiting customer confirmation</p>
                      </div>
                    </div>
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start text-left h-auto py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Order electrical supplies</p>
                        <p className="text-xs text-gray-500">Outlet and wiring components</p>
                      </div>
                    </div>
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start text-left h-auto py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Follow up on photos</p>
                        <p className="text-xs text-gray-500">Remind customer to upload</p>
                      </div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}