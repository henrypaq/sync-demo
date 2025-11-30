# Sync - Service Management Platform Demo

A modern, responsive service management platform demo UI designed for trades like plumbing, electrical, and cleaning services. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Dashboard**: Overview cards showing today's jobs, active calls, revenue summary, and completed jobs
- **Jobs Management**: Three-column layout for job list, job details, and job actions
- **Call Logs**: Comprehensive call management with search and filtering
- **Receptionist**: Incoming job requests and customer inquiry management
- **Responsive Design**: Desktop-first design that works on mobile devices
- **Modern UI**: Clean, professional interface with smooth animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: React hooks

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── dashboard/          # Dashboard page
│   ├── jobs/              # Jobs management page
│   ├── calls/             # Call logs page
│   ├── receptionist/      # Receptionist page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (redirects to dashboard)
├── components/
│   ├── layout/            # Layout components
│   │   ├── Navbar.tsx     # Top navigation
│   │   ├── MainLayout.tsx # Main layout wrapper
│   │   ├── PageContainer.tsx # Page container
│   │   └── FloatingActionButton.tsx # FAB component
│   └── ui/                # shadcn/ui components
├── data/
│   └── mock-data.ts       # Mock data for demo
└── lib/
    └── utils.ts           # Utility functions
```

## Pages

### Dashboard (`/dashboard`)
- Overview statistics cards
- Recent jobs list
- Quick action buttons
- Real-time status indicators

### Jobs (`/jobs`)
- Three-column layout: job list, job details, job actions
- Search and filter functionality
- Job status management
- Customer information display

### Calls (`/calls`)
- Call log management
- Search and filter calls
- Call details and notes
- Quick actions for callbacks

### Receptionist (`/receptionist`)
- Incoming job requests
- Customer inquiry management
- Live status indicators
- Quick service links

## Design Features

- **Clean Layout**: Card-based panels with rounded corners and soft shadows
- **Professional Theme**: Light theme with purple accents
- **Responsive**: Works on desktop and mobile devices
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: Proper contrast ratios and keyboard navigation

## Demo Data

The application uses mock data stored in `src/data/mock-data.ts` including:
- Job listings with customer information
- Call logs with timestamps and notes
- Dashboard statistics
- Receptionist requests

## Customization

- **Colors**: Update Tailwind CSS classes to change the color scheme
- **Components**: Modify shadcn/ui components in `src/components/ui/`
- **Data**: Update mock data in `src/data/mock-data.ts`
- **Pages**: Add new pages in the `src/app/` directory

## License

This project is for demonstration purposes only.