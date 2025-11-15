"use client";

interface ProfileHeaderProps {
  gender: string;
  age: number;
  location: string;
  onBack?: () => void;
}

export default function ProfileHeader({ gender, age, location, onBack }: ProfileHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 pb-4">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-900 hover:text-gray-600 transition-colors"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        <span className="text-lg font-medium">{gender}, {age}</span>
      </button>
      
      <div className="flex items-center gap-2 text-gray-900">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        <span className="text-lg font-medium">{location}</span>
      </div>
    </div>
  );
}

