'use client'

export function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div 
          key={i} 
          className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6"
        >
          <div className="skeleton-shimmer h-4 w-20 mb-4 rounded" />
          <div className="skeleton-shimmer h-6 w-full mb-2 rounded" />
          <div className="skeleton-shimmer h-6 w-3/4 mb-4 rounded" />
          <div className="skeleton-shimmer h-4 w-32 mb-4 rounded" />
          <div className="grid grid-cols-3 gap-2 pt-4 border-t-2 border-gray-100">
            <div className="skeleton-shimmer h-8 w-full rounded" />
            <div className="skeleton-shimmer h-8 w-full rounded" />
            <div className="skeleton-shimmer h-8 w-full rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}