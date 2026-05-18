
export default function BreakingBar() {
  return (
    <div className="bg-black text-white overflow-hidden border-b border-gray-800">

      <div className="max-w-7xl mx-auto px-4 flex items-center h-10">

        {/* Label */}
        <div className="flex items-center gap-2 pe-4 border-e border-gray-700">
          <span className="text-red-500 font-bold text-xs tracking-wider">
            BREAKING
          </span>
        </div>

        {/* Scrolling Text */}
        <div className="ms-4 flex-1 whitespace-nowrap overflow-hidden relative">
          <div className="animate-scroll flex gap-10 text-sm">
            <span>India announces new digital economy mission 2026</span>
            <span>Global markets show strong recovery after tech surge</span>
            <span>AI adoption increases across software industry</span>
            <span>Sports: India wins thrilling last over match</span>
          </div>
        </div>

      </div>
    </div>
  );
}