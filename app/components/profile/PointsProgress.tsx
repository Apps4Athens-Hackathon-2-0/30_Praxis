interface PointsProgressProps {
  currentPoints: number;
  nextLevelPoints: number;
  currentLevel: number;
}

export default function PointsProgress({ currentPoints, nextLevelPoints, currentLevel }: PointsProgressProps) {
  const progress = (currentPoints / nextLevelPoints) * 100;
  const pointsToNext = nextLevelPoints - currentPoints;

  return (
    <div className="mx-6 mb-6 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#7084bd] to-[#2cb7a3] flex items-center justify-center">
            <span className="text-white text-sm font-bold">{currentLevel}</span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Πόντοι</h3>
            <p className="text-xs text-gray-500">{pointsToNext} για το Επίπεδο {currentLevel + 1}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">{currentPoints}</p>
          <p className="text-xs text-gray-500">/ {nextLevelPoints}</p>
        </div>
      </div>
      
      <div className="relative w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#7084bd] to-[#2cb7a3] rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
