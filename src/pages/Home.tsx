import { Link } from 'react-router-dom';

interface CardProps {
  title: string;
  size?: 'large' | 'small';
  link: string;
}

const DashboardCard: React.FC<CardProps> = ({ title, size = 'small', link }) => {
  return (
    <Link 
      to={link}
      className={`flex flex-col justify-between p-6 border-2 border-black rounded-[2rem] transition-all duration-150 cursor-pointer text-left
        ${size === 'large' 
          ? 'bg-white text-brand-black col-span-2 md:col-span-1 md:row-span-2 min-h-[240px] md:min-h-[340px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1' 
          : 'bg-white text-brand-black min-h-[140px] md:min-h-[180px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1'
        }`}
    >
      <div className="flex flex-col h-full justify-between gap-6">
        <div>
          <h3 className={`font-black text-gray-900 mb-2 font-heading ${size === 'large' ? 'text-3xl' : 'text-2xl'}`}>
            {title}
          </h3>
        </div>
        <div className="text-right font-bold text-sm text-brand-red">
          Open →
        </div>
      </div>
    </Link>
  );
};

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      
      {/* Title Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-brand-black tracking-tight mb-3">
          WELCOME TO THE ACTIVITIES HUB!
        </h1>
        <p className="text-lg text-brand-black-50 max-w-2xl font-medium leading-relaxed">
          Your central reference for logistics operations.
        </p>
      </div>

      {/* Responsive Layout Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        <DashboardCard 
          title="View SOPs" 
          size="large"
          link="/sops"
        />
        <DashboardCard 
          title="Reserve a Venue" 
          size="small"
          link="/venues"
        />
        <DashboardCard 
          title="Send an Email" 
          size="small"
          link="/emails"
        />
        <DashboardCard 
          title="Download Forms" 
          size="small"
          link="/resources"
        />
        <DashboardCard 
          title="Have a Question?" 
          size="small"
          link="/faqs"
        />
      </div>

    </div>
  );
}