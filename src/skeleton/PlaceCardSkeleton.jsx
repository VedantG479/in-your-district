import { MapPinned, Star } from "lucide-react";

export default function PlaceCardSkeleton() {
    return (
        <div className="w-[360px] max-h-[75vh] overflow-hidden rounded-[28px] border border-white/10 bg-[#101216]/90 p-4 backdrop-blur-xl">
            <div className="mb-4 animate-pulse">
                <div className="flex items-start justify-between">
                    <div className="h-7 w-[220px] rounded-lg bg-white/10" />

                    <div className="h-8 w-8 rounded-full bg-white/10" />
                </div>

                <div className="mt-3 flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-white/10" />
                    <div className="h-3 w-8 rounded bg-white/10" />
                    <div className="h-3 w-20 rounded bg-white/10" />
                </div>
            </div>

            <div className="mb-5 grid h-[240px] grid-cols-2 gap-2 animate-pulse">
                <div className="h-full rounded-xl bg-white/10" />

                <div className="grid grid-rows-2 gap-2">
                    <div className="rounded-xl bg-white/10" />
                    <div className="rounded-xl bg-white/10" />
                </div>
            </div>

            <div className="mb-5 flex gap-3 animate-pulse">
                {Array.from({ length: 7 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-12 w-12 rounded-full bg-white/10"
                    />
                ))}
            </div>
            <div className="mb-5 h-4 w-[260px] animate-pulse rounded bg-white/10" />
            <div className="h-12 w-full animate-pulse rounded-2xl bg-[#D9916B]/30" />
        </div>
    );
}