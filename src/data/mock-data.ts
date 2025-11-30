export interface Job {
  id: string;
  title: string;
  description: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled' | 'needs-confirmation';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  service: 'plumbing' | 'electrical' | 'cleaning' | 'hvac';
  scheduledDate: string;
  estimatedDuration: number;
  price: number;
  technician?: {
    name: string;
    id: string;
  };
  notes: string[];
  customerUploads?: string[];
}

export interface Call {
  id: string;
  customer: {
    name: string;
    phone: string;
  };
  type: 'incoming' | 'outgoing';
  duration: number;
  timestamp: string;
  status: 'answered' | 'missed' | 'voicemail';
  notes?: string;
  purpose?: 'new booking' | 'inquiry' | 'customer question';
  transcript?: string;
}

export interface DashboardStats {
  todaysJobs: number;
  activeCalls: number;
  totalRevenue: number;
  completedJobs: number;
  pendingJobs: number;
}

export interface ReceptionistRequest {
  id: string;
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  service: string;
  urgency: 'low' | 'medium' | 'high';
  message: string;
  timestamp: string;
  status: 'new' | 'assigned' | 'contacted';
}

// Mock data
export const mockJobs: Job[] = [
  {
    id: '2',
    title: 'Bathroom Deep Clean',
    description: 'Complete bathroom cleaning including tile, grout, and fixtures.',
    customer: {
      name: 'David Chen',
      phone: '(555) 234-5678',
      email: 'david.chen@email.com',
      address: '456 Pine Avenue, Springfield, IL 62702'
    },
    status: 'in-progress',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-25T12:00:00',
    estimatedDuration: 60,
    price: 120,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Customer prefers morning appointments', 'Bathroom on second floor']
  },
  {
    id: '3',
    title: 'Office Deep Cleaning',
    description: 'Monthly deep cleaning service for downtown office building. Includes all floors.',
    customer: {
      name: 'ABC Corporation',
      phone: '(555) 345-6789',
      email: 'facilities@abc-corp.com',
      address: '789 Business Plaza, Springfield, IL 62703'
    },
    status: 'answered',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-20T08:00:00',
    estimatedDuration: 240,
    price: 400,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Regular monthly service', 'Special attention to conference rooms']
  },
  {
    id: '4',
    title: 'Carpet Steam Cleaning',
    description: 'Professional carpet steam cleaning for living room and bedrooms.',
    customer: {
      name: 'Robert Williams',
      phone: '(555) 456-7890',
      email: 'rob.williams@email.com',
      address: '321 Elm Drive, Springfield, IL 62704'
    },
    status: 'answered',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-21T11:00:00',
    estimatedDuration: 120,
    price: 180,
    notes: ['Customer has pets', 'Focus on pet stains']
  },
  {
    id: '5',
    title: 'Window Cleaning Service',
    description: 'Professional window cleaning for entire home including exterior windows.',
    customer: {
      name: 'Jennifer Davis',
      phone: '(555) 567-8901',
      email: 'jen.davis@email.com',
      address: '654 Maple Street, Springfield, IL 62705'
    },
    status: 'answered',
    priority: 'urgent',
    service: 'cleaning',
    scheduledDate: '2025-10-21T13:00:00',
    estimatedDuration: 150,
    price: 300,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Two-story home', 'Customer very particular about streak-free finish']
  },
  {
    id: '6',
    title: 'Move-Out Cleaning',
    description: 'Complete move-out cleaning for rental property. All areas included.',
    customer: {
      name: 'Thomas Anderson',
      phone: '(555) 678-9012',
      email: 'thomas.a@email.com',
      address: '987 Cedar Lane, Springfield, IL 62706'
    },
    status: 'answered',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-10-20T11:00:00',
    estimatedDuration: 180,
    price: 250,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Rental property inspection', 'Must pass landlord standards']
  },
  {
    id: '7',
    title: 'Post-Construction Cleanup',
    description: 'Clean up after home renovation. Remove construction dust and debris.',
    customer: {
      name: 'Emily Rodriguez',
      phone: '(555) 789-0123',
      email: 'emily.r@email.com',
      address: '147 Birch Street, Springfield, IL 62707'
    },
    status: 'answered',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-10-21T15:00:00',
    estimatedDuration: 180,
    price: 350,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Recent kitchen renovation', 'Heavy dust removal needed']
  },
  {
    id: '8',
    title: 'Weekly House Cleaning',
    description: 'Regular weekly cleaning service. Maintenance cleaning.',
    customer: {
      name: 'James Wilson',
      phone: '(555) 890-1234',
      email: 'james.w@email.com',
      address: '258 Spruce Avenue, Springfield, IL 62708'
    },
    status: 'answered',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-20T10:00:00',
    estimatedDuration: 120,
    price: 140,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Weekly recurring service', 'Customer very satisfied']
  },
  {
    id: '9',
    title: 'Garage Deep Clean',
    description: 'Complete garage cleaning including floor scrubbing and organization.',
    customer: {
      name: 'Amanda Foster',
      phone: '(555) 901-2345',
      email: 'amanda.f@email.com',
      address: '369 Willow Drive, Springfield, IL 62709'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-22T09:00:00',
    estimatedDuration: 150,
    price: 200,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Two-car garage', 'Oil stains on floor']
  },
  {
    id: '10',
    title: 'Air Duct Cleaning',
    description: 'Professional air duct cleaning for improved air quality.',
    customer: {
      name: 'Kevin Brown',
      phone: '(555) 012-3456',
      email: 'kevin.b@email.com',
      address: '741 Poplar Street, Springfield, IL 62710'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-22T14:00:00',
    estimatedDuration: 150,
    price: 280,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Customer has allergies', 'Specialized equipment needed']
  },
  {
    id: '11',
    title: 'Refrigerator Deep Clean',
    description: 'Complete refrigerator cleaning including coils and interior.',
    customer: {
      name: 'Rachel Green',
      phone: '(555) 123-7890',
      email: 'rachel.g@email.com',
      address: '852 Oak Avenue, Springfield, IL 62711'
    },
    status: 'completed',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-21T17:00:00',
    estimatedDuration: 90,
    price: 120,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Side-by-side refrigerator', 'Customer wants food-safe cleaning']
  },
  {
    id: '12',
    title: 'Upholstery Cleaning',
    description: 'Professional upholstery cleaning for living room furniture.',
    customer: {
      name: 'Mark Taylor',
      phone: '(555) 234-8901',
      email: 'mark.t@email.com',
      address: '963 Pine Drive, Springfield, IL 62712'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-22T11:00:00',
    estimatedDuration: 120,
    price: 160,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Leather sofa and chairs', 'Customer has pets']
  },
  {
    id: '13',
    title: 'Tile and Grout Cleaning',
    description: 'Professional tile and grout cleaning for kitchen and bathroom floors.',
    customer: {
      name: 'Patricia Martinez',
      phone: '(555) 345-9012',
      email: 'patricia.m@email.com',
      address: '147 Elm Street, Springfield, IL 62713'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-22T10:00:00',
    estimatedDuration: 120,
    price: 180,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['White grout needs special attention', 'Customer wants eco-friendly products']
  },
  {
    id: '14',
    title: 'Deep Oven Cleaning',
    description: 'Complete oven cleaning including racks, interior, and exterior.',
    customer: {
      name: 'Christopher Lee',
      phone: '(555) 456-0123',
      email: 'chris.l@email.com',
      address: '258 Maple Drive, Springfield, IL 62714'
    },
    status: 'in-progress',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-21T12:00:00',
    estimatedDuration: 90,
    price: 110,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Self-cleaning oven', 'Heavy grease buildup']
  },
  {
    id: '15',
    title: 'Basement Deep Clean',
    description: 'Complete basement cleaning including walls, floors, and storage areas.',
    customer: {
      name: 'Michelle White',
      phone: '(555) 567-1234',
      email: 'michelle.w@email.com',
      address: '369 Oak Avenue, Springfield, IL 62715'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-20T15:00:00',
    estimatedDuration: 180,
    price: 220,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Finished basement', 'Customer preparing for guests']
  },
  {
    id: '16',
    title: 'Attic Cleaning Service',
    description: 'Complete attic cleaning including dust removal and organization.',
    customer: {
      name: 'Daniel Kim',
      phone: '(555) 678-2345',
      email: 'daniel.k@email.com',
      address: '741 Pine Street, Springfield, IL 62716'
    },
    status: 'in-progress',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-10-23T09:00:00',
    estimatedDuration: 150,
    price: 190,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Insulation present', 'Special dust masks needed']
  },
  {
    id: '17',
    title: 'Pool House Cleaning',
    description: 'Complete pool house cleaning including changing rooms and equipment areas.',
    customer: {
      name: 'Jennifer Adams',
      phone: '(555) 789-3456',
      email: 'jennifer.a@email.com',
      address: '852 Cedar Lane, Springfield, IL 62717'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-23T14:00:00',
    estimatedDuration: 120,
    price: 160,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Chlorine-resistant products needed', 'Pool equipment present']
  },
  {
    id: '18',
    title: 'Laundry Room Deep Clean',
    description: 'Complete laundry room cleaning including appliances and storage areas.',
    customer: {
      name: 'Robert Taylor',
      phone: '(555) 890-4567',
      email: 'robert.t@email.com',
      address: '963 Birch Drive, Springfield, IL 62718'
    },
    status: 'completed',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-21T19:00:00',
    estimatedDuration: 90,
    price: 130,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Front-loading machines', 'Customer wants mold prevention']
  },
  {
    id: '19',
    title: 'Patio and Deck Cleaning',
    description: 'Outdoor patio and deck cleaning including furniture and surfaces.',
    customer: {
      name: 'Susan Clark',
      phone: '(555) 901-5678',
      email: 'susan.c@email.com',
      address: '147 Willow Avenue, Springfield, IL 62719'
    },
    status: 'in-progress',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-24T10:00:00',
    estimatedDuration: 150,
    price: 200,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Weather dependent', 'Pressure washing included']
  },
  {
    id: '20',
    title: 'Home Office Deep Clean',
    description: 'Complete home office cleaning including electronics and furniture.',
    customer: {
      name: 'Michael Brown',
      phone: '(555) 012-6789',
      email: 'michael.b@email.com',
      address: '258 Spruce Street, Springfield, IL 62720'
    },
    status: 'completed',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-20T13:00:00',
    estimatedDuration: 120,
    price: 150,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Home office setup', 'Customer works from home']
  },
  {
    id: '21',
    title: 'Mudroom Deep Clean',
    description: 'Complete mudroom cleaning including shoe storage and entryway.',
    customer: {
      name: 'Lisa Johnson',
      phone: '(555) 123-8901',
      email: 'lisa.j@email.com',
      address: '369 Poplar Avenue, Springfield, IL 62721'
    },
    status: 'in-progress',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-24T11:00:00',
    estimatedDuration: 90,
    price: 120,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['High traffic area', 'Pet hair removal needed']
  },
  {
    id: '22',
    title: 'Pantry Organization and Clean',
    description: 'Complete pantry cleaning and organization service.',
    customer: {
      name: 'David Wilson',
      phone: '(555) 234-9012',
      email: 'david.w@email.com',
      address: '741 Oak Drive, Springfield, IL 62722'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-22T16:00:00',
    estimatedDuration: 120,
    price: 140,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Organization included', 'Customer wants labels']
  },
  {
    id: '23',
    title: 'Guest Bathroom Deep Clean',
    description: 'Complete guest bathroom cleaning including all fixtures and surfaces.',
    customer: {
      name: 'Sarah Davis',
      phone: '(555) 345-0123',
      email: 'sarah.d@email.com',
      address: '852 Elm Street, Springfield, IL 62723'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-20T16:30:00',
    estimatedDuration: 75,
    price: 100,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Guest arriving tomorrow', 'Customer very satisfied']
  },
  {
    id: '24',
    title: 'Utility Room Cleaning',
    description: 'Complete utility room cleaning including washer, dryer, and storage.',
    customer: {
      name: 'John Martinez',
      phone: '(555) 456-1234',
      email: 'john.m@email.com',
      address: '963 Pine Lane, Springfield, IL 62724'
    },
    status: 'in-progress',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-25T09:00:00',
    estimatedDuration: 90,
    price: 110,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Tight space', 'Water heater present']
  },
  {
    id: '25',
    title: 'Sunroom Deep Clean',
    description: 'Complete sunroom cleaning including windows, furniture, and floors.',
    customer: {
      name: 'Karen Anderson',
      phone: '(555) 567-2345',
      email: 'karen.a@email.com',
      address: '147 Maple Avenue, Springfield, IL 62725'
    },
    status: 'pending',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-25T14:00:00',
    estimatedDuration: 150,
    price: 170,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Lots of windows', 'Plant-friendly products']
  },
  {
    id: '26',
    title: 'Garage Floor Cleaning',
    description: 'Professional garage floor cleaning and degreasing.',
    customer: {
      name: 'Brian Taylor',
      phone: '(555) 678-3456',
      email: 'brian.t@email.com',
      address: '258 Cedar Drive, Springfield, IL 62726'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-10-23T10:00:00',
    estimatedDuration: 120,
    price: 160,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Oil stains present', 'Pressure washing needed']
  },
  {
    id: '27',
    title: 'Walk-in Closet Organization',
    description: 'Complete walk-in closet cleaning and organization service.',
    customer: {
      name: 'Amy White',
      phone: '(555) 789-4567',
      email: 'amy.w@email.com',
      address: '369 Birch Street, Springfield, IL 62727'
    },
    status: 'pending',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-26T11:00:00',
    estimatedDuration: 180,
    price: 200,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Master bedroom closet', 'Organization included']
  },
  {
    id: '28',
    title: 'Fireplace and Hearth Clean',
    description: 'Complete fireplace and hearth cleaning service.',
    customer: {
      name: 'Kevin Brown',
      phone: '(555) 890-5678',
      email: 'kevin.b@email.com',
      address: '741 Willow Lane, Springfield, IL 62728'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-21T20:00:00',
    estimatedDuration: 90,
    price: 130,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Wood-burning fireplace', 'Ash removal included']
  },
  {
    id: '29',
    title: 'Storage Room Deep Clean',
    description: 'Complete storage room cleaning including shelving and organization.',
    customer: {
      name: 'Nancy Clark',
      phone: '(555) 901-6789',
      email: 'nancy.c@email.com',
      address: '852 Spruce Avenue, Springfield, IL 62729'
    },
    status: 'pending',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-10-26T15:00:00',
    estimatedDuration: 120,
    price: 140,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Basement storage', 'Dust removal needed']
  },
  {
    id: '30',
    title: 'Exercise Room Deep Clean',
    description: 'Complete home gym/exercise room cleaning and sanitizing.',
    customer: {
      name: 'Tom Rodriguez',
      phone: '(555) 012-7890',
      email: 'tom.r@email.com',
      address: '963 Oak Street, Springfield, IL 62730'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-10-24T13:00:00',
    estimatedDuration: 150,
    price: 180,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Exercise equipment present', 'Sanitizing included']
  },
  {
    id: '31',
    title: 'Office Deep Clean',
    description: 'Full office sanitization ahead of board meeting.',
    customer: {
      name: 'Olivia Harper',
      phone: '(555) 111-2233',
      email: 'olivia.harper@email.com',
      address: '101 Center Plaza, Springfield, IL 62730'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-03T09:00:00',
    estimatedDuration: 180,
    price: 260,
    technician: {
      name: 'Henry',
      id: 'tech-004'
    },
    notes: ['Focus on conference rooms', 'Use hypoallergenic products']
  },
  {
    id: '32',
    title: 'Condo Turnover Clean',
    description: 'Complete turnover clean for new tenant move-in.',
    customer: {
      name: 'Marcus Lee',
      phone: '(555) 222-3344',
      email: 'marcus.lee@email.com',
      address: '22 Market Street, Springfield, IL 62731'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-02T11:30:00',
    estimatedDuration: 150,
    price: 210,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['New appliances installed', 'Leave welcome note']
  },
  {
    id: '33',
    title: 'Restaurant Hood Degrease',
    description: 'Kitchen hood degreasing and inspection.',
    customer: {
      name: 'Sunrise Diner',
      phone: '(555) 333-4455',
      email: 'manager@sunrisediner.com',
      address: '455 Oak Boulevard, Springfield, IL 62732'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-04T12:30:00',
    estimatedDuration: 210,
    price: 320,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Complete before opening hours', 'Check fire suppression filters']
  },
  {
    id: '34',
    title: 'Medical Suite Sterilization',
    description: 'Deep clean and sterilization for medical office.',
    customer: {
      name: 'Dr. Patel Clinic',
      phone: '(555) 444-5566',
      email: 'office@drpatelclinic.com',
      address: '77 Health Way, Springfield, IL 62733'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-05T13:00:00',
    estimatedDuration: 210,
    price: 290,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Ensure sterilization log is updated', 'Replace exam table paper']
  },
  {
    id: '35',
    title: 'High-Rise Window Cleaning',
    description: 'Exterior and interior glass cleaning for penthouse level.',
    customer: {
      name: 'Skyline Residences',
      phone: '(555) 555-6677',
      email: 'concierge@skylineresidences.com',
      address: '900 Skyline Drive, Springfield, IL 62734'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-06T11:30:00',
    estimatedDuration: 150,
    price: 340,
    technician: {
      name: 'Henry',
      id: 'tech-004'
    },
    notes: ['Bring harness equipment', 'Weather check required']
  },
  {
    id: '36',
    title: 'Fitness Center Refresh',
    description: 'Deep clean locker rooms and equipment at community gym.',
    customer: {
      name: 'City Wellness Center',
      phone: '(555) 666-7788',
      email: 'manager@citywellness.com',
      address: '150 Wellness Loop, Springfield, IL 62735'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-07T12:30:00',
    estimatedDuration: 200,
    price: 275,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Steam clean shower areas', 'Refill sanitizer stations']
  },
  {
    id: '37',
    title: 'Residential Move-Out Clean',
    description: 'Top-to-bottom clean for departing homeowners.',
    customer: {
      name: 'Jackson Family',
      phone: '(555) 777-8899',
      email: 'jacksons@email.com',
      address: '18 Meadow Lane, Springfield, IL 62736'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-08T08:00:00',
    estimatedDuration: 240,
    price: 360,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Include carpet shampoo', 'Bag up remaining donations']
  },
  {
    id: '38',
    title: 'Townhouse Refresh',
    description: 'Full townhouse clean ahead of open house.',
    customer: {
      name: 'Parker Family',
      phone: '(555) 888-9900',
      email: 'parker.family@email.com',
      address: '42 Brookside Drive, Springfield, IL 62737'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-02T08:30:00',
    estimatedDuration: 150,
    price: 245,
    technician: {
      name: 'Henry',
      id: 'tech-004'
    },
    notes: ['Focus on main level', 'Provide staging-ready finish']
  },
  {
    id: '39',
    title: 'Patio Pressure Wash',
    description: 'Pressure wash patio and outdoor furniture set.',
    customer: {
      name: 'Linda Robbins',
      phone: '(555) 809-1122',
      email: 'linda.robbins@email.com',
      address: '19 River Path, Springfield, IL 62738'
    },
    status: 'completed',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-11-02T14:30:00',
    estimatedDuration: 60,
    price: 120,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Cover nearby landscaping', 'Use low-pressure setting on furniture']
  },
  {
    id: '40',
    title: 'Event Hall Reset',
    description: 'Post-event cleanup and floor polish.',
    customer: {
      name: 'Riverfront Events',
      phone: '(555) 900-2211',
      email: 'events@riverfront.com',
      address: '600 Riverside Plaza, Springfield, IL 62739'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-02T16:30:00',
    estimatedDuration: 180,
    price: 360,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Remove confetti and debris', 'Finish by 7 PM']
  },
  {
    id: '41',
    title: 'Corporate Lobby Polish',
    description: 'Detailing lobby floors, fixtures, and glass.',
    customer: {
      name: 'Allied Financial',
      phone: '(555) 777-1122',
      email: 'facilities@alliedfinancial.com',
      address: '88 Commerce Way, Springfield, IL 62740'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-03T12:15:00',
    estimatedDuration: 120,
    price: 225,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Polish brass fixtures', 'Refresh planter areas']
  },
  {
    id: '42',
    title: 'Evening Suite Refresh',
    description: 'Touch-up clean for executive suite between meetings.',
    customer: {
      name: 'Bright Tech Labs',
      phone: '(555) 733-1188',
      email: 'ops@brighttechlabs.com',
      address: '480 Innovation Blvd, Springfield, IL 62741'
    },
    status: 'completed',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-11-03T15:30:00',
    estimatedDuration: 60,
    price: 110,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Refresh hospitality station', 'Replace linens']
  },
  {
    id: '43',
    title: 'Art Gallery Detail',
    description: 'Dust and polish art gallery ahead of exhibit opening.',
    customer: {
      name: 'Gallery 22',
      phone: '(555) 744-2299',
      email: 'curator@gallery22.com',
      address: '22 Artisan Lane, Springfield, IL 62742'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-04T09:00:00',
    estimatedDuration: 180,
    price: 240,
    technician: {
      name: 'Henry',
      id: 'tech-004'
    },
    notes: ['Use microfiber only', 'No harsh chemicals near artwork']
  },
  {
    id: '44',
    title: 'Midtown Loft Clean',
    description: 'Deep clean loft prior to buyer walkthrough.',
    customer: {
      name: 'Kelly Simmons',
      phone: '(555) 755-3388',
      email: 'kelly.simmons@email.com',
      address: '130 Midtown Ave, Springfield, IL 62743'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-04T16:30:00',
    estimatedDuration: 120,
    price: 210,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Detail kitchen backsplash', 'Steam mop hardwood']
  },
  {
    id: '45',
    title: 'Warehouse Floor Scrub',
    description: 'Industrial scrub and seal for warehouse floor.',
    customer: {
      name: 'Logix Distribution',
      phone: '(555) 766-4499',
      email: 'facilities@logix.com',
      address: '901 Commerce Court, Springfield, IL 62744'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-05T08:30:00',
    estimatedDuration: 240,
    price: 380,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Section off loading bay', 'Apply new floor sealant']
  },
  {
    id: '46',
    title: 'Showroom Reset',
    description: 'Evening clean and merchandising reset.',
    customer: {
      name: 'Modern Living Co.',
      phone: '(555) 788-5500',
      email: 'hello@modernliving.com',
      address: '55 Design Loop, Springfield, IL 62745'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-05T17:00:00',
    estimatedDuration: 120,
    price: 230,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Steam clean area rugs', 'Re-stage feature displays']
  },
  {
    id: '47',
    title: 'Daycare Sanitize',
    description: 'Morning sanitation of daycare classrooms and play areas.',
    customer: {
      name: 'Little Steps Daycare',
      phone: '(555) 799-6611',
      email: 'director@littlesteps.com',
      address: '300 Maple Court, Springfield, IL 62746'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-06T08:45:00',
    estimatedDuration: 150,
    price: 265,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Disinfect toys', 'Restock sanitation supplies']
  },
  {
    id: '48',
    title: 'Leasing Office Shine',
    description: 'Evening refresh for community leasing office.',
    customer: {
      name: 'Riverbend Residences',
      phone: '(555) 811-7722',
      email: 'leasing@riverbend.com',
      address: '12 Riverbend Way, Springfield, IL 62747'
    },
    status: 'completed',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-11-06T15:30:00',
    estimatedDuration: 60,
    price: 115,
    technician: {
      name: 'Henrietta Brooks',
      id: 'tech-005'
    },
    notes: ['Refresh brochure racks', 'Wipe touchscreen kiosks']
  },
  {
    id: '49',
    title: 'Retail Reset',
    description: 'Pre-opening clean and product reset for retail store.',
    customer: {
      name: 'Style Loft',
      phone: '(555) 822-8833',
      email: 'manager@styleloft.com',
      address: '210 Fashion Row, Springfield, IL 62748'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-07T09:00:00',
    estimatedDuration: 120,
    price: 205,
    technician: {
      name: 'Henry',
      id: 'tech-004'
    },
    notes: ['Dust shelving units', 'Refresh fitting rooms']
  },
  {
    id: '50',
    title: 'Estate Detail',
    description: 'Comprehensive clean for large estate prior to dinner party.',
    customer: {
      name: 'Jonathan Pierce',
      phone: '(555) 833-9944',
      email: 'jpierce@email.com',
      address: '8 Grandview Terrace, Springfield, IL 62749'
    },
    status: 'completed',
    priority: 'urgent',
    service: 'cleaning',
    scheduledDate: '2025-11-07T16:30:00',
    estimatedDuration: 240,
    price: 520,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Two-team crew', 'Polish silver and glassware']
  },
  {
    id: '51',
    title: 'Staging Clean',
    description: 'Clean and stage model home before weekend showings.',
    customer: {
      name: 'Noble Realty',
      phone: '(555) 844-1155',
      email: 'assist@noblerealty.com',
      address: '77 Ridgeview Road, Springfield, IL 62750'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-08T12:30:00',
    estimatedDuration: 180,
    price: 250,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Style accent pillows', 'Stage fresh flowers']
  },
  {
    id: '52',
    title: 'Evening Event Cleanup',
    description: 'Evening cleanup for community fundraiser.',
    customer: {
      name: 'Springfield Arts Council',
      phone: '(555) 855-2266',
      email: 'events@springfieldarts.org',
      address: '500 Cultural Way, Springfield, IL 62751'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-08T17:00:00',
    estimatedDuration: 150,
    price: 275,
    technician: {
      name: 'Henrietta Brooks',
      id: 'tech-005'
    },
    notes: ['Break down staging', 'Coordinate trash removal']
  },
  {
    id: '53',
    title: 'Office Lighting Retrofit',
    description: 'Replace outdated office lighting with energy-efficient LEDs.',
    customer: {
      name: 'Beacon Analytics',
      phone: '(555) 911-3322',
      email: 'ops@beaconanalytics.com',
      address: '410 Metric Plaza, Springfield, IL 62752'
    },
    status: 'completed',
    priority: 'high',
    service: 'electrical',
    scheduledDate: '2025-11-10T09:00:00',
    estimatedDuration: 210,
    price: 420,
    technician: {
      name: 'Alex Chen',
      id: 'tech-006'
    },
    notes: ['Awaiting facilities approval', 'Requires scissor lift reservation']
  },
  {
    id: '54',
    title: 'Commercial HVAC Filter Replacement',
    description: 'Quarterly replacement of rooftop HVAC filters.',
    customer: {
      name: 'Northview Offices',
      phone: '(555) 922-4433',
      email: 'maintenance@northview.com',
      address: '225 Skyline Road, Springfield, IL 62753'
    },
    status: 'completed',
    priority: 'medium',
    service: 'hvac',
    scheduledDate: '2025-11-12T12:45:00',
    estimatedDuration: 150,
    price: 310,
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    },
    notes: ['Customer to confirm rooftop access', 'Bring fall protection gear']
  },
  {
    id: '55',
    title: 'Outlet Sparking Repair',
    description: 'Customer reports outlet sparking when plugging in devices. Plate shows dark discoloration on one corner. Customer will upload photos of outlet and surrounding area.',
    customer: {
      name: 'Henry Paquin',
      phone: '(514) 555-0123',
      email: 'henry.paquin@email.com',
      address: '1260 Maple Street, Montreal, QC'
    },
    status: 'needs-confirmation',
    priority: 'high',
    service: 'electrical',
    scheduledDate: '2025-11-17T14:00:00',
    estimatedDuration: 180,
    price: 180,
    technician: {
      name: 'Henry',
      id: 'tech-004'
    },
    notes: ['Customer to upload photos of outlet and surrounding area', 'Issue started yesterday, happens every time outlet is used', 'Plate shows dark discoloration on one corner'],
    customerUploads: ['/images-2.jpeg', '/44927872aafc2602cf85cafc302cb4ffcc2e4bcd.jpeg', '/vv113tzizla51.jpg']
  },
  {
    id: '56',
    title: 'Condo Lounge Touch-Up',
    description: 'Light refresh of common lounge prior to board meeting.',
    customer: {
      name: 'Harborview Condos',
      phone: '(555) 944-6655',
      email: 'concierge@harborview.com',
      address: '12 Harborview Way, Springfield, IL 62755'
    },
    status: 'completed',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-10T13:30:00',
    estimatedDuration: 120,
    price: 160,
    technician: {
      name: 'Maria Garcia',
      id: 'tech-003'
    },
    notes: ['Confirm furniture layout with concierge', 'Stock coffee station supplies']
  },
  {
    id: '57',
    title: 'Backup Generator Test',
    description: 'Quarterly testing of backup generator and transfer switch.',
    customer: {
      name: 'Eastlake Bank',
      phone: '(555) 955-7766',
      email: 'facilities@eastlakebank.com',
      address: '701 Market Avenue, Springfield, IL 62756'
    },
    status: 'completed',
    priority: 'high',
    service: 'electrical',
    scheduledDate: '2025-11-10T16:15:00',
    estimatedDuration: 150,
    price: 390,
    technician: {
      name: 'Alex Chen',
      id: 'tech-006'
    },
    notes: ['Coordinate brief power interruption', 'Capture load test results']
  },
  {
    id: '58',
    title: 'Retail Lighting Audit',
    description: 'Audit spotlight placement ahead of holiday merchandising.',
    customer: {
      name: 'Brightline Apparel',
      phone: '(555) 966-8877',
      email: 'ops@brightlineapparel.com',
      address: '340 Fashion Court, Springfield, IL 62757'
    },
    status: 'completed',
    priority: 'medium',
    service: 'electrical',
    scheduledDate: '2025-11-11T10:00:00',
    estimatedDuration: 180,
    price: 280,
    technician: {
      name: 'Henry',
      id: 'tech-004'
    },
    notes: ['Bring light meter', 'Coordinate with merchandising lead']
  },
  {
    id: '59',
    title: 'Server Room Deep Clean',
    description: 'Dust mitigation and cable management in server environment.',
    customer: {
      name: 'DataWorks Labs',
      phone: '(555) 977-9988',
      email: 'it@dataplexlabs.com',
      address: '88 Innovation Drive, Springfield, IL 62758'
    },
    status: 'completed',
    priority: 'high',
    service: 'cleaning',
    scheduledDate: '2025-11-11T15:30:00',
    estimatedDuration: 180,
    price: 320,
    technician: {
      name: 'Lisa Thompson',
      id: 'tech-002'
    },
    notes: ['Observe anti-static procedures', 'Label cable trays']
  },
  {
    id: '73',
    title: 'Kitchen Sink Leak Repair',
    description: 'Under-sink leak detected. Customer noticed water pooling under kitchen sink cabinet.',
    customer: {
      name: 'Sarah Martinez',
      phone: '(514) 555-2345',
      email: 'sarah.martinez@email.com',
      address: '845 Rue Sherbrooke, Montreal, QC'
    },
    status: 'completed',
    priority: 'medium',
    service: 'plumbing',
    scheduledDate: '2025-11-13T10:00:00',
    estimatedDuration: 120,
    price: 195,
    notes: ['Check water shutoff valve', 'Bring replacement gaskets']
  },
  {
    id: '74',
    title: 'Office HVAC Maintenance',
    description: 'Quarterly HVAC maintenance and filter replacement for downtown office space.',
    customer: {
      name: 'TechStart Inc.',
      phone: '(514) 555-3456',
      email: 'facilities@techstart.com',
      address: '1200 Boulevard René-Lévesque, Montreal, QC'
    },
    status: 'completed',
    priority: 'medium',
    service: 'hvac',
    scheduledDate: '2025-11-13T13:30:00',
    estimatedDuration: 180,
    price: 320,
    notes: ['Access via loading dock', 'Contact building manager for entry']
  },
  {
    id: '75',
    title: 'Bathroom Faucet Replacement',
    description: 'Replace old bathroom faucet with new model. Customer has purchased faucet already.',
    customer: {
      name: 'Michael Chen',
      phone: '(514) 555-4567',
      email: 'michael.chen@email.com',
      address: '567 Avenue du Parc, Montreal, QC'
    },
    status: 'pending',
    priority: 'low',
    service: 'plumbing',
    scheduledDate: '2025-11-14T09:00:00',
    estimatedDuration: 90,
    price: 150,
    notes: ['Customer has new faucet ready', 'Check water pressure after installation']
  },
  {
    id: '60',
    title: 'Apartment Deep Clean',
    description: 'Move-out deep cleaning service for 2-bedroom apartment. All rooms including kitchen and bathrooms.',
    customer: {
      name: 'Jennifer Walsh',
      phone: '(514) 555-5678',
      email: 'jennifer.walsh@email.com',
      address: '234 Rue Saint-Hubert, Montreal, QC'
    },
    status: 'pending',
    priority: 'medium',
    service: 'cleaning',
    scheduledDate: '2025-11-14T11:00:00',
    estimatedDuration: 240,
    price: 280,
    notes: ['Move-out cleaning', 'Focus on kitchen and bathrooms', 'Empty apartment']
  },
  {
    id: '61',
    title: 'Circuit Breaker Panel Inspection',
    description: 'Annual electrical panel inspection and safety check for residential property.',
    customer: {
      name: 'Robert Tremblay',
      phone: '(514) 555-6789',
      email: 'robert.tremblay@email.com',
      address: '890 Rue Beaubien, Montreal, QC'
    },
    status: 'pending',
    priority: 'medium',
    service: 'electrical',
    scheduledDate: '2025-11-15T14:00:00',
    estimatedDuration: 120,
    price: 220,
    notes: ['Annual inspection', 'Check all breakers', 'Test GFCI outlets']
  },
  {
    id: '62',
    title: 'Commercial Floor Cleaning',
    description: 'Weekly commercial floor cleaning for retail store. Includes mopping and buffing.',
    customer: {
      name: 'Boutique Moderne',
      phone: '(514) 555-7890',
      email: 'info@boutiquemoderne.com',
      address: '1500 Rue Sainte-Catherine, Montreal, QC'
    },
    status: 'pending',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-11-15T16:00:00',
    estimatedDuration: 90,
    price: 140,
    notes: ['After hours cleaning', 'Use store entrance', 'Contact manager on arrival']
  },
  {
    id: '63',
    title: 'Garbage Disposal Installation',
    description: 'Install new garbage disposal unit. Customer has unit ready for installation.',
    customer: {
      name: 'David Kim',
      phone: '(514) 555-8901',
      email: 'david.kim@email.com',
      address: '678 Rue Saint-Denis, Montreal, QC'
    },
    status: 'pending',
    priority: 'medium',
    service: 'plumbing',
    scheduledDate: '2025-11-16T11:00:00',
    estimatedDuration: 120,
    price: 210,
    notes: ['Customer has disposal unit', 'Check electrical connection', 'Test operation']
  },
  {
    id: '64',
    title: 'Duct Cleaning Service',
    description: 'Residential duct cleaning for 3-bedroom home. Includes all vents and main ductwork.',
    customer: {
      name: 'Amanda Foster',
      phone: '(514) 555-9012',
      email: 'amanda.foster@email.com',
      address: '345 Avenue Mont-Royal, Montreal, QC'
    },
    status: 'pending',
    priority: 'low',
    service: 'hvac',
    scheduledDate: '2025-11-16T13:00:00',
    estimatedDuration: 180,
    price: 350,
    notes: ['Full duct cleaning', 'Check for mold', 'Replace filters']
  },
  {
    id: '66',
    title: 'Window Cleaning Service',
    description: 'Interior and exterior window cleaning for 2-story home. All windows and frames.',
    customer: {
      name: 'Lisa Thompson',
      phone: '(514) 555-1235',
      email: 'lisa.thompson@email.com',
      address: '789 Rue Saint-Urbain, Montreal, QC'
    },
    status: 'pending',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-11-17T10:30:00',
    estimatedDuration: 150,
    price: 180,
    notes: ['Interior and exterior', 'Include window sills', 'Check for streaks']
  },
  {
    id: '68',
    title: 'Office Carpet Cleaning',
    description: 'Deep carpet cleaning for office space. Multiple rooms and common areas.',
    customer: {
      name: 'Legal Partners LLP',
      phone: '(514) 555-3457',
      email: 'facilities@legalpartners.com',
      address: '2000 Boulevard de Maisonneuve, Montreal, QC'
    },
    status: 'pending',
    priority: 'low',
    service: 'cleaning',
    scheduledDate: '2025-11-18T08:00:00',
    estimatedDuration: 300,
    price: 450,
    notes: ['After hours preferred', 'Multiple rooms', 'Move furniture as needed']
  },
  {
    id: '69',
    title: 'Thermostat Replacement',
    description: 'Replace old thermostat with smart thermostat. Customer has purchased new unit.',
    customer: {
      name: 'Maria Garcia',
      phone: '(514) 555-4568',
      email: 'maria.garcia@email.com',
      address: '567 Rue Ontario, Montreal, QC'
    },
    status: 'pending',
    priority: 'low',
    service: 'hvac',
    scheduledDate: '2025-11-18T13:30:00',
    estimatedDuration: 90,
    price: 175,
    notes: ['Customer has thermostat', 'Program settings', 'Test heating and cooling']
  },
  {
    id: '70',
    title: 'Bathroom Exhaust Fan Repair',
    description: 'Bathroom exhaust fan not working. Needs inspection and repair or replacement.',
    customer: {
      name: 'Christopher Lee',
      phone: '(514) 555-5679',
      email: 'christopher.lee@email.com',
      address: '890 Rue Saint-Laurent, Montreal, QC'
    },
    status: 'pending',
    priority: 'medium',
    service: 'electrical',
    scheduledDate: '2025-11-18T15:15:00',
    estimatedDuration: 75,
    price: 145,
    notes: ['Check motor', 'Test switch', 'May need replacement']
  },
  {
    id: '71',
    title: 'Emergency Pipe Repair',
    description: 'Burst pipe in basement. Water damage reported. Urgent repair needed.',
    customer: {
      name: 'Patricia O\'Brien',
      phone: '(514) 555-6780',
      email: 'patricia.obrien@email.com',
      address: '1123 Rue de la Visitation, Montreal, QC'
    },
    status: 'completed',
    priority: 'high',
    service: 'plumbing',
    scheduledDate: '2025-11-16T09:00:00',
    estimatedDuration: 120,
    price: 250,
    notes: ['Emergency repair', 'Check for water damage', 'May need pipe replacement'],
    technician: {
      name: 'Mike Rodriguez',
      id: 'tech-001'
    }
  },
  {
    id: '76',
    title: 'Residential HVAC Inspection',
    description: 'Annual HVAC system inspection and maintenance for residential property.',
    customer: {
      name: 'Patricia O\'Brien',
      phone: '(514) 555-6780',
      email: 'patricia.obrien@email.com',
      address: '1123 Rue de la Visitation, Montreal, QC'
    },
    status: 'pending',
    priority: 'medium',
    service: 'hvac',
    scheduledDate: '2025-11-16T14:00:00',
    estimatedDuration: 120,
    price: 200,
    notes: ['Annual inspection', 'Check filters', 'Test heating system']
  }
];

export const mockCalls: Call[] = [
  {
    id: 'call-henry-tiles',
    customer: {
      name: 'Henry Paquin',
      phone: '(514) 555-0123'
    },
    type: 'incoming',
    duration: 240,
    timestamp: '2025-11-13T15:30:00',
    status: 'answered',
    notes: 'Electrical outlet sparking issue. Scheduled for Monday November 17 at 2:00 PM. Customer to upload photos of outlet and surrounding area.',
    purpose: 'new booking',
    transcript: `Agent: Hi, thanks for calling Montreal Electrical. How can I help you?

⸻

Customer: Hi, I'm having an issue with one of my outlets. It keeps sparking when I plug something in

⸻

Agent: I see. When did you first notice the sparking and does it happen every time you use the outlet?

⸻

Customer: It started yesterday and it happens pretty much every time

⸻

Agent: Understood. Is anything around the outlet warm to the touch or do you see any discolouration on the plate

⸻

Customer: The plate looks a little dark on one corner

⸻

Agent: Ok. I want to make sure our technician arrives fully prepared, so can I send you a text message with a link where you can upload a few photos of the outlet and the surrounding area. That will help us confirm the issue before the visit.

⸻

Customer: Sure

⸻

Agent: Perfect. I just sent the message. Upload the photos anytime in the next hour. In the meantime let's find a time that works for you. The earliest availability is tomorrow morning at nine.

⸻

Customer: I can't do that, I'm available starting on Monday.

⸻

Agent: No problem. We have Monday afternoon at two or the following morning at ten. Do either of those work for you?

⸻

Customer: Monday at two works

⸻

Agent: Great. I'll reserve the visit for Monday at two. I just need a few details to complete the booking. Can I have your full name

⸻

Customer: Yes it is Henry Paquin

⸻

Agent: Thank you Henry. What's the address for the appointment?

⸻

Customer: It is twelve sixty Maple Street in Montreal

⸻

Agent: Got it. Is the phone number you're calling from the best way to reach you if anything changes?

⸻

Customer: Yes

⸻

Agent: Perfect. Everything is confirmed. I'll send you an SMS reminder before the appointment. If you need to update any details about your booking you can call this number at any time and I'll help you right away. Thank you for choosing Montreal Electrical and have a great day!

⸻

Customer: Thanks`
  },
  {
    id: 'call-1',
    customer: {
      name: 'Sarah Johnson',
      phone: '(555) 123-4567'
    },
    type: 'incoming',
    duration: 240,
    timestamp: '2025-10-21T08:30:00',
    status: 'answered',
    notes: 'Called about kitchen sink issue. Scheduled for today.'
  },
  {
    id: 'call-2',
    customer: {
      name: 'Michael Rodriguez',
      phone: '(555) 234-5678'
    },
    type: 'incoming',
    duration: 180,
    timestamp: '2025-10-21T09:15:00',
    status: 'answered',
    notes: 'Bathroom faucet repair needed. Very urgent.'
  },
  {
    id: 'call-3',
    customer: {
      name: 'Emily Chen',
      phone: '(555) 345-6789'
    },
    type: 'outgoing',
    duration: 320,
    timestamp: '2025-10-20T10:45:00',
    status: 'answered',
    notes: 'Follow-up on electrical panel upgrade quote.'
  },
  {
    id: 'call-4',
    customer: {
      name: 'Robert Williams',
      phone: '(555) 456-7890'
    },
    type: 'incoming',
    duration: 320,
    timestamp: '2024-02-20T11:20:00',
    status: 'answered',
    notes: 'HVAC maintenance inquiry. Scheduled for tomorrow.'
  },
  {
    id: 'call-5',
    customer: {
      name: 'Jennifer Davis',
      phone: '(555) 567-8901'
    },
    type: 'incoming',
    duration: 0,
    timestamp: '2024-02-20T12:05:00',
    status: 'missed',
    notes: 'No voicemail left.'
  },
  {
    id: 'call-6',
    customer: {
      name: 'Thomas Anderson',
      phone: '(555) 678-9012'
    },
    type: 'incoming',
    duration: 195,
    timestamp: '2024-02-20T13:30:00',
    status: 'answered',
    notes: 'Water heater making strange noises. Needs inspection.'
  },
  {
    id: 'call-7',
    customer: {
      name: 'Lisa Thompson',
      phone: '(555) 789-0123'
    },
    type: 'outgoing',
    duration: 145,
    timestamp: '2024-02-20T14:15:00',
    status: 'answered',
    notes: 'Confirming tomorrow\'s cleaning service appointment.'
  },
  {
    id: 'call-8',
    customer: {
      name: 'James Wilson',
      phone: '(555) 890-1234'
    },
    type: 'incoming',
    duration: 280,
    timestamp: '2024-02-20T15:45:00',
    status: 'answered',
    notes: 'Kitchen drain completely blocked. Emergency call.'
  },
  {
    id: 'call-9',
    customer: {
      name: 'Maria Garcia',
      phone: '(555) 901-2345'
    },
    type: 'incoming',
    duration: 0,
    timestamp: '2024-02-20T16:20:00',
    status: 'missed',
    notes: 'Left voicemail about gutter cleaning service.'
  },
  {
    id: 'call-10',
    customer: {
      name: 'David Kim',
      phone: '(555) 012-3456'
    },
    type: 'incoming',
    duration: 220,
    timestamp: '2024-02-20T17:10:00',
    status: 'answered',
    notes: 'Need estimate for bathroom renovation project.'
  },
  {
    id: 'call-11',
    customer: {
      name: 'Amanda Foster',
      phone: '(555) 123-7890'
    },
    type: 'outgoing',
    duration: 165,
    timestamp: '2024-02-20T18:00:00',
    status: 'answered',
    notes: 'Follow-up call about plumbing repair completed yesterday.'
  },
  {
    id: 'call-12',
    customer: {
      name: 'Unknown Caller',
      phone: '(555) 234-8901'
    },
    type: 'incoming',
    duration: 0,
    timestamp: '2024-02-20T18:45:00',
    status: 'missed',
    notes: 'No voicemail left.'
  },
  {
    id: 'call-13',
    customer: {
      name: 'Kevin Brown',
      phone: '(555) 345-9012'
    },
    type: 'incoming',
    duration: 310,
    timestamp: '2024-02-20T19:30:00',
    status: 'answered',
    notes: 'HVAC system not heating properly. Needs urgent repair.'
  },
  {
    id: 'call-14',
    customer: {
      name: 'Rachel Green',
      phone: '(555) 456-0123'
    },
    type: 'incoming',
    duration: 190,
    timestamp: '2024-02-20T20:15:00',
    status: 'answered',
    notes: 'Looking for regular house cleaning service. Weekly visits.'
  },
  {
    id: 'call-15',
    customer: {
      name: 'Mark Taylor',
      phone: '(555) 567-1234'
    },
    type: 'outgoing',
    duration: 0,
    timestamp: '2024-02-20T21:00:00',
    status: 'missed',
    notes: 'Customer did not answer callback about electrical work.'
  },
  {
    id: 'call-31',
    customer: {
      name: 'Olivia Harper',
      phone: '(555) 111-2233'
    },
    type: 'incoming',
    duration: 360,
    timestamp: '2025-11-01T15:00:00',
    status: 'answered',
    notes: 'Confirmed office deep clean for Monday 8:00 AM.',
    purpose: 'new booking'
  },
  {
    id: 'call-32',
    customer: {
      name: 'Marcus Lee',
      phone: '(555) 222-3344'
    },
    type: 'incoming',
    duration: 240,
    timestamp: '2025-11-02T13:15:00',
    status: 'answered',
    notes: 'Scheduled condo turnover clean for Sunday at 11:30 AM.',
    purpose: 'new booking'
  },
  {
    id: 'call-33',
    customer: {
      name: 'Sunrise Diner',
      phone: '(555) 333-4455'
    },
    type: 'incoming',
    duration: 300,
    timestamp: '2025-11-03T08:10:00',
    status: 'answered',
    notes: 'Booked hood degrease for Tuesday midday service.',
    purpose: 'new booking'
  },
  {
    id: 'call-34',
    customer: {
      name: 'Dr. Patel Clinic',
      phone: '(555) 444-5566'
    },
    type: 'incoming',
    duration: 285,
    timestamp: '2025-11-04T10:45:00',
    status: 'answered',
    notes: 'Confirmed suite sterilization for Wednesday early afternoon.',
    purpose: 'new booking'
  },
  {
    id: 'call-35',
    customer: {
      name: 'Skyline Residences',
      phone: '(555) 555-6677'
    },
    type: 'incoming',
    duration: 210,
    timestamp: '2025-11-05T16:00:00',
    status: 'answered',
    notes: 'Approved high-rise window cleaning for Thursday late morning.',
    purpose: 'new booking'
  },
  {
    id: 'call-36',
    customer: {
      name: 'City Wellness Center',
      phone: '(555) 666-7788'
    },
    type: 'incoming',
    duration: 250,
    timestamp: '2025-11-06T12:20:00',
    status: 'answered',
    notes: 'Scheduled gym refresh for Friday late morning.',
    purpose: 'new booking'
  },
  {
    id: 'call-37',
    customer: {
      name: 'Jackson Family',
      phone: '(555) 777-8899'
    },
    type: 'incoming',
    duration: 330,
    timestamp: '2025-11-07T15:40:00',
    status: 'answered',
    notes: 'Confirmed move-out clean for Saturday morning.',
    purpose: 'new booking'
  },
  {
    id: 'call-38',
    customer: {
      name: 'Parker Family',
      phone: '(555) 888-9900'
    },
    type: 'incoming',
    duration: 280,
    timestamp: '2025-11-01T10:15:00',
    status: 'answered',
    notes: 'Booked townhouse refresh for Sunday 8 AM.',
    purpose: 'new booking'
  },
  {
    id: 'call-39',
    customer: {
      name: 'Linda Robbins',
      phone: '(555) 809-1122'
    },
    type: 'incoming',
    duration: 190,
    timestamp: '2025-11-01T13:40:00',
    status: 'answered',
    notes: 'Scheduled patio pressure wash for Sunday afternoon.',
    purpose: 'new booking'
  },
  {
    id: 'call-40',
    customer: {
      name: 'Riverfront Events',
      phone: '(555) 900-2211'
    },
    type: 'incoming',
    duration: 260,
    timestamp: '2025-11-02T09:20:00',
    status: 'answered',
    notes: 'Coordinated event hall reset for Sunday evening.',
    purpose: 'new booking'
  },
  {
    id: 'call-41',
    customer: {
      name: 'Allied Financial',
      phone: '(555) 777-1122'
    },
    type: 'incoming',
    duration: 210,
    timestamp: '2025-11-02T16:10:00',
    status: 'answered',
    notes: 'Confirmed corporate lobby polish for Monday afternoon.',
    purpose: 'new booking'
  },
  {
    id: 'call-42',
    customer: {
      name: 'Bright Tech Labs',
      phone: '(555) 733-1188'
    },
    type: 'incoming',
    duration: 170,
    timestamp: '2025-11-03T09:05:00',
    status: 'answered',
    notes: 'Booked evening suite refresh for Monday 5 PM.',
    purpose: 'new booking'
  },
  {
    id: 'call-43',
    customer: {
      name: 'Gallery 22',
      phone: '(555) 744-2299'
    },
    type: 'incoming',
    duration: 240,
    timestamp: '2025-11-03T11:40:00',
    status: 'answered',
    notes: 'Scheduled gallery detailing for early Tuesday.',
    purpose: 'new booking'
  },
  {
    id: 'call-44',
    customer: {
      name: 'Kelly Simmons',
      phone: '(555) 755-3388'
    },
    type: 'incoming',
    duration: 215,
    timestamp: '2025-11-04T09:50:00',
    status: 'answered',
    notes: 'Set up midtown loft clean for Tuesday afternoon.',
    purpose: 'new booking'
  },
  {
    id: 'call-45',
    customer: {
      name: 'Logix Distribution',
      phone: '(555) 766-4499'
    },
    type: 'incoming',
    duration: 310,
    timestamp: '2025-11-04T15:25:00',
    status: 'answered',
    notes: 'Arranged warehouse floor scrub for Wednesday morning.',
    purpose: 'new booking'
  },
  {
    id: 'call-46',
    customer: {
      name: 'Modern Living Co.',
      phone: '(555) 788-5500'
    },
    type: 'incoming',
    duration: 185,
    timestamp: '2025-11-05T11:40:00',
    status: 'answered',
    notes: 'Booked evening showroom reset for Wednesday.',
    purpose: 'new booking'
  },
  {
    id: 'call-47',
    customer: {
      name: 'Little Steps Daycare',
      phone: '(555) 799-6611'
    },
    type: 'incoming',
    duration: 270,
    timestamp: '2025-11-05T14:15:00',
    status: 'answered',
    notes: 'Confirmed daycare sanitation for Thursday morning.',
    purpose: 'new booking'
  },
  {
    id: 'call-48',
    customer: {
      name: 'Riverbend Residences',
      phone: '(555) 811-7722'
    },
    type: 'incoming',
    duration: 180,
    timestamp: '2025-11-06T10:05:00',
    status: 'answered',
    notes: 'Scheduled leasing office shine for Thursday evening.',
    purpose: 'new booking'
  },
  {
    id: 'call-49',
    customer: {
      name: 'Style Loft',
      phone: '(555) 822-8833'
    },
    type: 'incoming',
    duration: 195,
    timestamp: '2025-11-06T13:10:00',
    status: 'answered',
    notes: 'Booked Friday pre-opening retail reset.',
    purpose: 'new booking'
  },
  {
    id: 'call-50',
    customer: {
      name: 'Jonathan Pierce',
      phone: '(555) 833-9944'
    },
    type: 'incoming',
    duration: 305,
    timestamp: '2025-11-06T17:25:00',
    status: 'answered',
    notes: 'Arranged estate detail for Friday evening.',
    purpose: 'new booking'
  },
  {
    id: 'call-51',
    customer: {
      name: 'Noble Realty',
      phone: '(555) 844-1155'
    },
    type: 'incoming',
    duration: 230,
    timestamp: '2025-11-07T11:05:00',
    status: 'answered',
    notes: 'Confirmed Saturday staging clean.',
    purpose: 'new booking'
  },
  {
    id: 'call-52',
    customer: {
      name: 'Springfield Arts Council',
      phone: '(555) 855-2266'
    },
    type: 'incoming',
    duration: 260,
    timestamp: '2025-11-07T16:20:00',
    status: 'answered',
    notes: 'Booked evening event cleanup for Saturday.',
    purpose: 'new booking'
  },
  {
    id: 'call-53',
    customer: {
      name: 'Beacon Analytics',
      phone: '(555) 911-3322'
    },
    type: 'incoming',
    duration: 260,
    timestamp: '2025-11-08T14:20:00',
    status: 'answered',
    notes: 'Requested lighting retrofit for Monday; awaiting facilities approval.',
    purpose: 'new booking'
  },
  {
    id: 'call-54',
    customer: {
      name: 'Northview Offices',
      phone: '(555) 922-4433'
    },
    type: 'incoming',
    duration: 195,
    timestamp: '2025-11-09T11:35:00',
    status: 'answered',
    notes: 'Scheduled HVAC filter replacement for mid-week pending rooftop clearance.',
    purpose: 'new booking'
  },
  {
    id: 'call-55',
    customer: {
      name: 'Elmwood Property Group'
    },
    type: 'incoming',
    duration: 180,
    timestamp: '2025-11-10T09:10:00',
    status: 'answered',
    notes: 'Requested panel inspection for Friday, awaiting property manager confirmation.',
    purpose: 'new booking'
  },
  {
    id: 'call-56',
    customer: {
      name: 'Harborview Condos',
      phone: '(555) 944-6655'
    },
    type: 'incoming',
    duration: 170,
    timestamp: '2025-11-09T16:45:00',
    status: 'answered',
    notes: 'Requested lounge touch-up for Monday late morning; awaiting board confirmation.',
    purpose: 'new booking'
  },
  {
    id: 'call-57',
    customer: {
      name: 'Eastlake Bank',
      phone: '(555) 955-7766'
    },
    type: 'incoming',
    duration: 210,
    timestamp: '2025-11-09T18:10:00',
    status: 'answered',
    notes: 'Scheduled generator test for Monday afternoon pending security clearance.',
    purpose: 'new booking'
  },
  {
    id: 'call-58',
    customer: {
      name: 'Brightline Apparel',
      phone: '(555) 966-8877'
    },
    type: 'incoming',
    duration: 185,
    timestamp: '2025-11-10T08:20:00',
    status: 'answered',
    notes: 'Booked lighting audit for Tuesday morning; merchandising lead to meet onsite.',
    purpose: 'new booking'
  },
  {
    id: 'call-59',
    customer: {
      name: 'DataWorks Labs',
      phone: '(555) 977-9988'
    },
    type: 'incoming',
    duration: 200,
    timestamp: '2025-11-10T12:05:00',
    status: 'answered',
    notes: 'Set server room cleaning for Tuesday afternoon pending IT escort.',
    purpose: 'new booking'
  }
];

export const mockDashboardStats: DashboardStats = {
  todaysJobs: 3,
  activeCalls: 1,
  totalRevenue: 1850,
  completedJobs: 12,
  pendingJobs: 4
};

export const mockReceptionistRequests: ReceptionistRequest[] = [
  {
    id: 'req-1',
    customer: {
      name: 'Amanda Foster',
      phone: '(555) 678-9012',
      email: 'amanda.foster@email.com'
    },
    service: 'plumbing',
    urgency: 'high',
    message: 'My toilet is completely blocked and overflowing. Need help ASAP!',
    timestamp: '2024-02-20T12:30:00',
    status: 'new'
  },
  {
    id: 'req-2',
    customer: {
      name: 'Tom Anderson',
      phone: '(555) 789-0123'
    },
    service: 'electrical',
    urgency: 'medium',
    message: 'Several outlets in my living room stopped working after the storm last night.',
    timestamp: '2024-02-20T11:45:00',
    status: 'assigned'
  },
  {
    id: 'req-3',
    customer: {
      name: 'Linda Martinez',
      phone: '(555) 890-1234',
      email: 'linda.martinez@email.com'
    },
    service: 'cleaning',
    urgency: 'low',
    message: 'Looking for weekly house cleaning service. Can you provide a quote?',
    timestamp: '2024-02-20T10:15:00',
    status: 'contacted'
  }
];

