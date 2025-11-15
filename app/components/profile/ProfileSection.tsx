interface ProfileSectionProps {
  title: string;
  content: string;
}

export default function ProfileSection({ title, content }: ProfileSectionProps) {
  return (
    <div className="bg-gray-50 rounded-3xl px-6 py-6 mb-4">
      <h2 className="text-lg font-bold text-gray-900 mb-3">{title}</h2>
      <p className="text-gray-700 text-base leading-relaxed whitespace-pre-line">
        {content}
      </p>
    </div>
  );
}

