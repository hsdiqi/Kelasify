export interface PlanRecord {
  id: string;
  name: string;
  interval: string;
  price: string | number;
  discount: string | number;
  active: boolean;
}

export type PlanResponse = PlanRecord;
export type CreatePlanInput = Omit<PlanRecord, "id">;
export type UpdatePlanInput = Partial<CreatePlanInput>;
