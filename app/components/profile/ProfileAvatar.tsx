import Image, { StaticImageData } from "next/image";

interface ProfileAvatarProps {
  src?: string | StaticImageData;
  name: string;
}

export default function ProfileAvatar({ src, name }: ProfileAvatarProps) {
  return (
    <div className="flex justify-center mb-6">
      <div className="w-40 h-40 rounded-full overflow-hidden bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center">
        {src ? (
          <Image src={src} alt={name} width={160} height={160} className="w-full h-full object-cover" />
        ) : (
          <span className="text-5xl text-white font-bold">
            {name.charAt(0)}
          </span>
        )}
      </div>
    </div>
  );
}
