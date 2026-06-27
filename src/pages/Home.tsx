import React from 'react';

// Single reusable card component definition
interface CardProps {
  title: string;
  description: string;
  size?: 'large' | 'small';
}

const DashboardCard: React.FC<CardProps> = ({ title, description, size = 'small' }) => {
  return (
    <div 
      className={`flex flex-col justify-between p-8 bg-white border-2 border-black rounded-[2rem] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-150 cursor-pointer text-left
        ${size === 'large' ? 'md:row-span-2 min-h-[360px]' : 'min-h-[170px]'}`}
    >
      <div className="flex flex-col h-full justify-between">
        <div>
          <h3 className="text-2xl font-black text-gray-900 mb-2 font-heading">{title}</h3>
          <p className="text-sm font-medium text-gray-500 leading-relaxed">{description}</p>
        </div>
        <div className="text-right text-gray-400 font-bold text-sm">Open →</div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-sans">
      {/* Title Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tight text-gray-900 mb-3">
          WELCOME TO THE LOGISTICS HUB!
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl font-medium leading-relaxed">
          Your central reference for logistics operations — SOPs, venue reservation guidelines, email templates, and more.
        </p>
      </div>

      {/* Grid container optimized for Tailwind v4 */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6 auto-rows-fr">
        <DashboardCard 
          title="View SOPs" 
          description="Standard Operating Procedures for warehouse layout, security, and safety compliance guides."
          size="large"
        />
        <DashboardCard 
          title="Reserve a Venue" 
          description="Book conference spaces, training facilities, or specialized desks." 
          size="small"
        />
        <DashboardCard 
          title="Download Forms" 
          description="Access print-ready checklists, BOLs, and manifest templates." 
          size="small"
        />
        <DashboardCard 
          title="Send an Email" 
          description="Pre-approved automated message copies for clients and dispatch updates." 
          size="small"
        />
        <DashboardCard 
          title="Have a Question?" 
          description="Look up answers to common internal operational inquiries instantly." 
          size="small"
        />
      </div>
    </div>
  );
}