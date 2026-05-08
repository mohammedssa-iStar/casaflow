export default function SkeletonCard() {
  return (
    <div className="bg-ivory rounded-2xl overflow-hidden border border-sand/30">
      <div className="h-60 skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-3 skeleton rounded-full w-2/3" />
        <div className="h-5 skeleton rounded-full w-full" />
        <div className="h-4 skeleton rounded-full w-3/4" />
        <div className="flex gap-4">
          <div className="h-3 skeleton rounded-full w-16" />
          <div className="h-3 skeleton rounded-full w-16" />
          <div className="h-3 skeleton rounded-full w-16" />
        </div>
        <div className="h-7 skeleton rounded-full w-1/2" />
      </div>
    </div>
  );
}
