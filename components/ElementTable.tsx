import { elementIds } from "@/data/data";
import { cn } from "@/utils";

type Props = {
  selectedElectrolyzer: number
  selectedElements: string[];
  setSelectedElements: (ids: string[]) => void;
  elementStatus: Record<string, { element: string; status: "repair" | "assemble" }[]>
};

export default function ElementTable({ elementStatus, selectedElectrolyzer, selectedElements, setSelectedElements }: Props) {
  const toggle = (id: string) => {
    setSelectedElements(
      selectedElements.includes(id)
        ? selectedElements.filter(x => x !== id)
        : [...selectedElements, id]
    );
  };

  const currentStatus = elementStatus[selectedElectrolyzer]

  return (
    <div className="flex flex-col gap-1">
      <div className="bg-gray-100">
        Electrolyzer id : {selectedElectrolyzer}
      </div>
      <table className="w-full border-none">
        <thead>
          <tr className=" flex gap-4 p-4">
            <th>Position</th>
            <th className="whitespace-nowrap">Element Part ID</th>
          </tr>
        </thead>
        <tbody className="flex flex-col gap-4">
          {elementIds.map(el => {
            const isReady = currentStatus && currentStatus.find((obj) => obj.element == el.id)
            return (

              <tr key={el.id} className="border-none flex gap-4">
                <td className="w-16">{el.position}</td>
                <td className="font-medium">
                  <div className="flex gap-2 items-center whitespace-nowrap">
                    { !isReady && <input
                      type="checkbox"
                      checked={selectedElements.includes(el.id)}
                      onChange={() => toggle(el.id)}
                    />}
                    {el.id}
                    {isReady && (<div className={cn("rounded-md px-3 py-1 h-5 text-white text-xs font-normal pb-2 whitespace-nowrap",{"bg-green-500":isReady?.status == "assemble","bg-red-500":isReady?.status == "repair"})}>
                      {isReady?.status == "assemble" ? "Ready to assemble" : "Ready to repair"}
                    </div>)}
                  </div>
                </td>
              </tr>
            )
          }
          )}
        </tbody>
      </table>
    </div>
  );
}
