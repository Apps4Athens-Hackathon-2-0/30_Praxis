import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileAvatar from "../components/profile/ProfileAvatar";
import ProfileName from "../components/profile/ProfileName";
import ProfileBio from "../components/profile/ProfileBio";
import ProfileSection from "../components/profile/ProfileSection";
import PointsProgress from "../components/profile/PointsProgress";
import woman4 from "../local_data/woman4.png";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/signin");
  }

  const profileData = {
    gender: "Χρήστης",
    age: 25,
    location: "Αθήνα",
    name: session.user?.name || session.user?.email || "Χρήστης",
    avatar: woman4,
    bio: `Γεια! Είμαι ${session.user?.name || "μέλος της κοινότητας"} και με ενδιαφέρει να αφήνω θετικό αποτύπωμα στην κοινότητά μου μέσα από τον εθελοντισμό και τη βοήθεια προς τους άλλους.`,
    occupation: session.user?.job || "Εθελοντής κοινότητας",
    volunteerExperience: "Ενεργό μέλος σε τοπικές δράσεις και εκδηλώσεις",
    activities: 12,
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
          />
          
          <div className="mt-4">
            <ProfileName name={profileData.name} />
          </div>
          
          <ProfileBio bio={profileData.bio} />

          <div className="text-center text-sm font-semibold text-[#0f172a] mb-4">
            Συμμετοχές σε δράσεις: {profileData.activities}
          </div>
          
          <PointsProgress 
            currentPoints={profileData.points.current}
            nextLevelPoints={profileData.points.nextLevel}
            currentLevel={profileData.points.level}
          />
          
          <div className="px-6 pb-8">
            <ProfileSection 
              title="Επάγγελμα :"
              content={profileData.occupation}
            />
            
            <ProfileSection 
              title="Εμπειρία εθελοντισμού :"
              content={profileData.volunteerExperience}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
