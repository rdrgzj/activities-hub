import React from 'react';

interface CardProps {
  title: string;
  description: string;
  size?: 'large' | 'small';
}

const DashboardCard: React.FC<CardProps> = ({ title, description, size = 'small' }) => {
  return (
    <div 
      className={`flex flex-col justify-between p-8 border-2 border-black rounded-[2rem] transition-all duration-150 cursor-pointer text-left
        ${size === 'large' 
          ? 'bg-brand-gray text-gray-900 col-span-2 md:col-span-1 md:row-span-2 min-h-[340px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1' 
          : 'bg-white text-gray-900 min-h-[180px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1'
        }`}
    >
      <div className="flex flex-col h-full justify-between gap-6">
        <div>
          <h3 className={`font-black text-gray-900 mb-2 font-heading ${size === 'large' ? 'text-3xl' : 'text-2xl'}`}>
            {title}
          </h3>
          <p className="text-sm font-medium text-gray-500 leading-relaxed">
            {description}
          </p>
        </div>
        <div className="text-right font-bold text-sm text-[#10743C]">
          Open →
        </div>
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

      {/* Responsive Layout Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        <DashboardCard 
          title="View SOPs" 
          description="Standard Operating Procedures for warehouse layout, security, and safety compliance guides."
          size="large"
        />
        <DashboardCard 
          title="Reserve a Venue" 
          description="Book conference spaces, training facilities, or specialized desks." 
        />
        <DashboardCard 
          title="Download Forms" 
          description="Access print-ready checklists, BOLs, and manifest templates." 
        />
        <DashboardCard 
          title="Send an Email" 
          description="Pre-approved automated message copies for clients and dispatch updates." 
        />
        <DashboardCard 
          title="Have a Question?" 
          description="Look up answers to common internal operational inquiries instantly." 
        />
      </div>

    </div>
  );
}