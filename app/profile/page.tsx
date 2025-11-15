"use client";

import { useRouter } from "next/navigation";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileAvatar from "../components/profile/ProfileAvatar";
import ProfileName from "../components/profile/ProfileName";
import ProfileBio from "../components/profile/ProfileBio";
import ProfileSection from "../components/profile/ProfileSection";
import PointsProgress from "../components/profile/PointsProgress";

export default function ProfilePage() {
  const router = useRouter();

  const profileData = {
    gender: "Male",
    age: 32,
    location: "Moschato",
    name: "Panagiotis Papadopoylos",
    avatar: "",
    bio: "Heya! My name is Panagiotis and i work as a municipal employee. I love helping people in need. My field of expertise is animal handling and anti-pollution actions. HMU!",
    occupation: "municipal employee / υπάλληλος του δήμου Μοσχάτο. Εργάζομαι στον τομέα της καθαριότητας των πάρκων",
    volunteerExperience: "",
    points: {
      current: 850,
      nextLevel: 1000,
      level: 5
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-r from-[#7084bd] to-[#2cb7a3]">
      <div className="max-w-2xl mx-auto h-full relative overflow-y-auto">
        <div className="h-40"></div>
        
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10">
          <ProfileAvatar 
            src={profileData.avatar}
            name={profileData.name}
          />
        </div>
        
        <div className="bg-white rounded-t-[40px] pt-6 min-h-screen shadow-2xl relative">
          <ProfileHeader 
            gender={profileData.gender}
            age={profileData.age}
            location={profileData.location}
            onBack={() => router.back()}
          />
          
          <div className="mt-4">
          <ProfileName 
            name={profileData.name}
            onEdit={() => console.log("Edit profile")}
          />
          </div>
          
          <ProfileBio bio={profileData.bio} />
          
          <PointsProgress 
            currentPoints={profileData.points.current}
            nextLevelPoints={profileData.points.nextLevel}
            currentLevel={profileData.points.level}
          />
          
          <div className="px-6 pb-8">
            <ProfileSection 
              title="Occupation :"
              content={profileData.occupation}
            />
            
            <ProfileSection 
              title="Volunteer experience :"
              content={profileData.volunteerExperience}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

