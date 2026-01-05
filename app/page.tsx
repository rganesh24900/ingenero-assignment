"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ElectrolyzerList from "@/components/ElectrolyzerList";
import ElementTable from "@/components/ElementTable";
import Checklist from "@/components/Checklist";
import CommentsTable from "@/components/CommentsTable";
import ConfirmModal from "@/components/ConfirmModal";

export default function Home() {
  const [selectedElectrolyzer, setSelectedElectrolyzer] = useState<number | null>(null);
  const [selectedElements, setSelectedElements] = useState<string[]>([]);
  const [selectedChecklist, setSelectedChecklist] = useState<string[]>([]);
  const [modalAction, setModalAction] = useState<"repair" | "assemble" | null>(null);
  const [elementStatus, setElementStatus] = useState<Record<string, { element: string; status: "repair" | "assemble" }[]>>({})

  return (
    <>
      <Header />

      <div className="flex gap-6 p-6">
        <ElectrolyzerList
          selectedId={selectedElectrolyzer}
          onSelect={setSelectedElectrolyzer}
        />

        {selectedElectrolyzer && (
          <div className="flex flex-1 gap-6">
            <ElementTable
              elementStatus={elementStatus}
              selectedElectrolyzer={selectedElectrolyzer}
              selectedElements={selectedElements}
              setSelectedElements={setSelectedElements}
            />
            <div>
              {selectedElements.length > 0 && (
                <div className="flex flex-col gap-2">
                  <Checklist
                    selectedChecklist={selectedChecklist}
                    setSelectedChecklist={setSelectedChecklist}
                  />

                  <CommentsTable selectedElements={selectedElements} />

                  <div className="flex gap-4">
                    <button
                      onClick={() => setModalAction("repair")}
                      className="bg-gray-400 hover:bg-black text-white px-6 py-2 rounded"
                    >
                      Send to Repair
                    </button>

                    <button
                      onClick={() => setModalAction("assemble")}
                      className="bg-gray-400 hover:bg-black text-white px-6 py-2 rounded"
                    >
                      Ready to Assemble
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}
      </div>

      {modalAction && (
        <ConfirmModal
          action={modalAction}
          elements={selectedElements}
          onClose={() => setModalAction(null)}
          onConfirm={() => {
            if (!selectedElectrolyzer) return;
            let newElementStatus = { ...elementStatus }
            let selectedValue = selectedElements.map((element) => {
              return {
                element,
                status: modalAction
              }
            })
            newElementStatus[selectedElectrolyzer] = newElementStatus[selectedElectrolyzer] ? [...newElementStatus[selectedElectrolyzer], ...selectedValue] : [...selectedValue]

            setElementStatus(newElementStatus)
          }}
        />
      )}
    </>
  );
}
