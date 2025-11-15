"use client";

interface ProfileNameProps {
  name: string;
  onEdit?: () => void;
}

export default function ProfileName({ name, onEdit }: ProfileNameProps) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4 px-6">
      <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
      <button 
        onClick={onEdit}
        className="text-gray-600 hover:text-gray-800 transition-colors"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
        </svg>
      </button>
    </div>
  );
}

