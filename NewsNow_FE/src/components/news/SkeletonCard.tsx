export default function SkeletonCard() {
  return (
    <div className="flex gap-3 py-3.5 px-4 animate-pulse">
    <div className="w-[72px] h-[52px] rounded-lg bg-main-700 flex-shrink-0" />
    <div className="flex-1 space-y-2 pt-1">
      <div className="h-2.5 bg-main-700 rounded w-1/3" />
      <div className="h-3 bg-main-700 rounded w-4/5" />
      <div className="h-2.5 bg-main-700 rounded w-full" />
    </div>
  </div>
  );
}