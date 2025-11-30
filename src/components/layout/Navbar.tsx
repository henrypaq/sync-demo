'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Bell, 
  Settings, 
  User,
  ChevronDown,
  Play,
  Check
} from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useDemo } from '@/contexts/DemoContext';

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Jobs', href: '/jobs' },
  { name: 'Calls', href: '/calls' },
  { name: 'Customers', href: '/customers' },
  { name: 'Receptionist', href: '/receptionist' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { isDemoEnabled, toggleDemo } = useDemo();

  return (
    <nav className="px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <div className="relative w-10 h-10 overflow-hidden rounded-full">
              <Image
                src="/original-47bb8271a553cb7743538338882ac5ec.webp"
                alt="Sync Logo"
                fill
                className="object-cover scale-150"
              />
            </div>
          </Link>
        </div>

        {/* Navigation Links - Centered */}
        <div className="flex items-center space-x-2">
          {navigationItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <Button
                variant={pathname === item.href ? "default" : "ghost"}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  pathname === item.href 
                    ? "bg-black text-white shadow-lg hover:bg-gray-800" 
                    : "text-gray-600 hover:text-black hover:bg-gray-100/50"
                }`}
              >
                {item.name}
              </Button>
            </Link>
          ))}
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="relative bg-white rounded-full w-10 h-10">
            <Bell className="h-5 w-5 text-gray-600" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs bg-green-500">
              3
            </Badge>
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative bg-white rounded-full w-10 h-10">
                <Settings className="h-5 w-5 text-gray-600" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem onClick={toggleDemo} className="cursor-pointer">
                <div className="flex items-center gap-2 w-full">
                  {isDemoEnabled ? (
                    <>
                      <Check className="h-4 w-4 text-green-600" />
                      <span>Disable Demo Mode</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 text-blue-600" />
                      <span>Enable Demo Mode</span>
                    </>
                  )}
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Preferences</DropdownMenuItem>
              <DropdownMenuItem>Notifications</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="p-0 bg-white rounded-full w-10 h-10 overflow-hidden hover:bg-white">
                <div className="w-full h-full relative">
                  <Image
                    src="/A879817B-C22A-49EA-BDE7-1F0A9ABCBDC8_4_5005_c.jpeg"
                    alt="Profile"
                    fill
                    className="object-cover"
                  />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
