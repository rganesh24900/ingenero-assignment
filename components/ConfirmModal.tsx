type Props = {
  action: "repair" | "assemble";
  elements: string[];
  onClose: () => void;
  onConfirm: () => void
};

export default function ConfirmModal({ action, elements, onClose, onConfirm }: Props) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px]">
        <h2 className="font-semibold text-lg mb-4">Confirm Status</h2>

        <p className="text-sm mb-6">
          Update status of Element Part ID{" "}
          <strong>{elements.join(", ")}</strong> to{" "}
          <strong>
            {action === "repair" ? "Ready for Repair" : "Ready for Assembly"}
          </strong>
        </p>

        <div className="flex justify-end gap-4">
          <button onClick={onClose}>Cancel</button>
          <button onClick={onConfirm} className="bg-orange-600 text-white px-4 py-2 rounded">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
