/**
 * Loading placeholder shown inside a window while a dynamically-imported
 * app chunk downloads. Neutral semi-transparent grays read correctly on
 * both the light (#f3f3f3) and dark (#0a0a1e) window content backgrounds.
 */
export default function AppSkeleton() {
    const bar = "rgba(120,120,140,0.18)";
    const barSoft = "rgba(120,120,140,0.10)";
    return (
        <div className="w-full h-full p-6 animate-pulse" aria-label="Loading app" role="status">
            <div className="flex items-center gap-4 mb-6">
                <div className="rounded-full flex-shrink-0" style={{ width: 56, height: 56, background: bar }} />
                <div className="flex-1">
                    <div className="rounded mb-2" style={{ width: "40%", height: 14, background: bar }} />
                    <div className="rounded" style={{ width: "25%", height: 10, background: barSoft }} />
                </div>
            </div>
            <div className="space-y-3">
                <div className="rounded" style={{ width: "100%", height: 10, background: barSoft }} />
                <div className="rounded" style={{ width: "92%", height: 10, background: barSoft }} />
                <div className="rounded" style={{ width: "96%", height: 10, background: barSoft }} />
                <div className="rounded" style={{ width: "60%", height: 10, background: barSoft }} />
            </div>
            <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="rounded-lg" style={{ height: 72, background: barSoft }} />
                <div className="rounded-lg" style={{ height: 72, background: barSoft }} />
            </div>
        </div>
    );
}
