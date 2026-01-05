import { checklistItems } from "@/data/data";

type Props = {
  selectedChecklist: string[];
  setSelectedChecklist: (items: string[]) => void;
};

export default function Checklist({ selectedChecklist, setSelectedChecklist }: Props) {
  const toggle = (item: string) => {
    setSelectedChecklist(
      selectedChecklist.includes(item)
        ? selectedChecklist.filter(x => x !== item)
        : [...selectedChecklist, item]
    );
  };

  return (
    <div>
      <div className="flex justify-between">
        <h3 className="font-semibold">
          Disassembly Checklist ({selectedChecklist.length})
        </h3>
        <button onClick={() => setSelectedChecklist([])} className="text-sm underline">
          Clear Selection
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mt-2">
        {checklistItems.map(item => (
          <button
            key={item}
            onClick={() => toggle(item)}
            className={`px-3 py-1 rounded-full border ${
              selectedChecklist.includes(item)
                ? "bg-orange-100 border-orange-500"
                : "bg-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
