export interface PaymentRecord {
  id: string;
  subscription_id: string;
  amount: number;
  currency: string;
  status: "pending" | "success" | "failed" | "expired";
  provider: string | null;
  transaction_id: string | null;
  paid_at: Date | null;
  created_at: Date;
}

export type CreatePaymentInput = {
  subscription_id: string;
  amount: number;
  currency?: string;
};

export type PaymentResponse = PaymentRecord;
