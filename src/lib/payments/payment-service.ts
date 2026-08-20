import type { PaymentFilters, PaymentTransaction } from "@/types/payment";
export interface PaymentService { getPayments(filters?: Partial<PaymentFilters>): Promise<PaymentTransaction[]> }
