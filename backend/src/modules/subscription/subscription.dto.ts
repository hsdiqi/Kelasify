export interface SubscriptionRecord {
  id: string;
  user_id: string;
  plan_id: string;
  status: "active" | "inactive" | "expired" | "cancelled";
  started_at: Date;
  expires_at: Date;
  created_at: Date;
}

export type CreateSubscriptionInput = {
  user_id: string;
  plan_id: string;
};

export type SubscriptionResponse = SubscriptionRecord;
