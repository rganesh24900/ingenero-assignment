export type ElementPart = {
  position: number;
  id: string;
  status?: "READY_FOR_REPAIR" | "READY_FOR_ASSEMBLE";
  checklistCount?: number;
};

export type ModalAction = "repair" | "assemble" | null;
