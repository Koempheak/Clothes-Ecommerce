export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="skeleton aspect-[4/5] rounded-none" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-3.5 w-4/5 rounded-md" />
        <div className="skeleton h-3.5 w-3/5 rounded-md" />
        <div className="skeleton h-3 w-1/3 rounded-md" />
        <div className="flex items-center justify-between pt-2">
          <div className="skeleton h-4 w-16 rounded-md" />
          <div className="skeleton h-8 w-24 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  )
}
