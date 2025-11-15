interface ProfileBioProps {
  bio: string;
}

export default function ProfileBio({ bio }: ProfileBioProps) {
  return (
    <p className="text-center text-gray-700 text-base leading-relaxed mb-6 px-6">
      {bio}
    </p>
  );
}

