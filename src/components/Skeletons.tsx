export function ProjectCardSkeleton() {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-[#E8E4DC] shadow-sm flex flex-col justify-between animate-pulse">
      <div>
        {/* Image placeholder with shimmer */}
        <div className="relative aspect-[4/3] bg-stone-200/70 overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          {/* Badge skeleton */}
          <div className="absolute top-3 left-3 w-24 h-5 rounded-full bg-stone-300/80" />
          {/* Price skeleton */}
          <div className="absolute bottom-3 right-3 w-28 h-5 rounded-full bg-stone-300/80" />
        </div>

        {/* Content details */}
        <div className="p-6 sm:p-7 space-y-4">
          <div className="space-y-2">
            {/* Title */}
            <div className="h-7 w-3/4 rounded-md bg-stone-300/70" />
            {/* Location */}
            <div className="h-4 w-1/3 rounded bg-stone-200/80" />
          </div>

          {/* Tagline / description lines */}
          <div className="space-y-2 pt-1">
            <div className="h-3.5 w-full rounded bg-stone-200/70" />
            <div className="h-3.5 w-4/5 rounded bg-stone-200/70" />
          </div>

          {/* Specs Bar Skeleton */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#E8E4DC]">
            <div className="h-4 w-16 rounded bg-stone-200/80" />
            <div className="h-4 w-16 rounded bg-stone-200/80" />
            <div className="h-4 w-16 rounded bg-stone-200/80" />
          </div>
        </div>
      </div>

      {/* Button placeholder */}
      <div className="p-6 sm:p-7 pt-0">
        <div className="h-11 w-full rounded-xl bg-stone-200/70" />
      </div>
    </div>
  );
}

export function BlogPostCardSkeleton() {
  return (
    <div className="flex flex-col justify-between bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#E8E4DC] shadow-sm animate-pulse">
      <div>
        {/* Image banner */}
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-6 bg-stone-200/70">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </div>

        {/* Category & Read Time meta */}
        <div className="flex items-center gap-3 mb-3">
          <div className="h-4 w-20 rounded-full bg-stone-300/80" />
          <div className="h-3 w-12 rounded bg-stone-200/80" />
        </div>

        {/* Title */}
        <div className="space-y-2 mb-3">
          <div className="h-6 w-5/6 rounded-md bg-stone-300/70" />
          <div className="h-6 w-2/3 rounded-md bg-stone-300/70" />
        </div>

        {/* Excerpt */}
        <div className="space-y-2">
          <div className="h-3.5 w-full rounded bg-stone-200/70" />
          <div className="h-3.5 w-full rounded bg-stone-200/70" />
          <div className="h-3.5 w-3/4 rounded bg-stone-200/70" />
        </div>
      </div>

      {/* Footer link */}
      <div className="pt-6 mt-6 border-t border-[#E8E4DC] flex items-center justify-between">
        <div className="h-4 w-28 rounded bg-stone-200/80" />
        <div className="h-4 w-4 rounded-full bg-stone-200/80" />
      </div>
    </div>
  );
}
