type Props = {
    selectedElements: string[];
};

export default function CommentsTable({ selectedElements }: Props) {
    if (selectedElements.length === 0) return null;

    return (
        <div className="border rounded-md">
            <div className="grid grid-cols-2 bg-gray-100 px-4 py-2 text-sm font-medium">
                <span>Element Part ID</span>
                <span>Comments</span>
            </div>

            {selectedElements.map(id => (
                <div
                    key={id}
                    className="grid grid-cols-2 px-4 py-3 border-t items-center"
                >
                    <span className="text-sm">{id}</span>
                    <input
                        type="text"
                        placeholder="Write your comment"
                        className="border rounded px-3 py-1 text-sm w-full focus:outline-none focus:ring-1 focus:ring-gray-400"
                    />
                </div>
            ))}
        </div>
    );
}
