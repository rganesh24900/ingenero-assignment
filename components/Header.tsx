export default function Header() {
    return (
        <header className="h-14 w-full bg-gray-100 flex items-center justify-between px-6 border-b">
            {/* Left */}
            <h1 className="text-sm font-semibold text-gray-800">
                Tephram Assent Management Solution
            </h1>

            {/* Right */}
            <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-semibold">
                    JD
                </div>
                <div className="text-right leading-tight">
                    <p className="text-sm font-medium">Diso</p>
                    <p className="text-xs text-gray-500">Cell Renewal Group</p>
                </div>
            </div>
        </header>
    );
}
