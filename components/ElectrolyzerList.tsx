"use client";

import { useMemo, useState } from "react";
import { electrolyzerIds } from "@/data/data";

type Props = {
  selectedId: number | null;
  onSelect: (id: number) => void;
};

export default function ElectrolyzerList({ selectedId, onSelect }: Props) {
  const [search, setSearch] = useState("");

  const filteredIds = useMemo(() => {
    return electrolyzerIds.filter(id =>
      id.toString().includes(search.trim())
    );
  }, [search]);

  return (
    <aside className="w-64 border rounded-md p-4 h-fit">
      <h2 className="text-sm font-semibold mb-3">
        Available Electrolyzers ID
      </h2>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search Electrolyzer ID"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
        />
      </div>

      {/* List */}
      <div className="flex flex-col gap-2">
        {filteredIds.length === 0 && (
          <p className="text-xs text-gray-500 text-center">
            No Electrolyzer Found
          </p>
        )}

        {filteredIds.map(id => {
          const isSelected = id === selectedId;

          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`text-sm py-2 rounded border text-center transition ${
                isSelected
                  ? "border-orange-500 bg-orange-100 text-orange-700"
                  : "border-gray-300 bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {id}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
