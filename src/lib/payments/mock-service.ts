import type { PaymentFilters, PaymentMethod, PaymentProvider, PaymentStatus, PaymentTransaction } from "@/types/payment";
import type { PaymentService } from "./payment-service";

const methods: PaymentMethod[] = ["Credit Card", "Debit Card", "Bank Transfer", "Digital Wallet"];
const providers: PaymentProvider[] = ["Stripe", "Adyen", "PayPal"];
const countries = ["United States", "United Kingdom", "Germany", "Canada", "Australia"];
const reasons = ["Insufficient Funds", "Card Declined", "Expired Card", "Network Error"];
const categories = ["Software", "Retail", "Services", "Electronics"];

function seeded(index: number, salt: number) { const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453; return value - Math.floor(value); }

function buildPayments(): PaymentTransaction[] {
  const result: PaymentTransaction[] = [];
  const anchor = new Date("2026-08-19T12:00:00Z");
  for (let day = 0; day < 120; day += 1) {
    const date = new Date(anchor); date.setUTCDate(anchor.getUTCDate() - day);
    const count = 20 + Math.floor(seeded(day, 1) * 13) + (day < 30 ? 4 : 0);
    for (let item = 0; item < count; item += 1) {
      const index = day * 50 + item;
      const provider = providers[Math.floor(seeded(index, 2) * providers.length)];
      const method = methods[Math.floor(seeded(index, 3) * methods.length)];
      const risk = seeded(index, 4);
      const failureThreshold = day < 7 && provider === "PayPal" ? 0.12 : 0.055;
      let status: PaymentStatus = risk < failureThreshold ? "failed" : risk < failureThreshold + 0.035 ? "refunded" : risk < failureThreshold + 0.055 ? "pending" : "succeeded";
      const amount = Math.round((28 + seeded(index, 5) * 1175) * 100) / 100;
      const transactionDate = new Date(date); transactionDate.setUTCHours(Math.floor(seeded(index, 6) * 24), Math.floor(seeded(index, 7) * 60));
      if (day > 1 && status === "pending") status = "succeeded";
      result.push({
        id: `PAY-${String(index + 10000).padStart(6, "0")}`, orderId: `ORD-${String(index + 5000).padStart(6, "0")}`,
        customer: `Customer ${String((index % 240) + 1).padStart(3, "0")}`, amount, currency: "USD", method, provider, status,
        transactionDate: transactionDate.toISOString(), settlementDate: status === "succeeded" ? new Date(transactionDate.getTime() + 86400000).toISOString() : null,
        refundAmount: status === "refunded" ? Math.round(amount * (seeded(index, 8) > 0.25 ? 1 : 0.5) * 100) / 100 : 0,
        failureReason: status === "failed" ? reasons[Math.floor(seeded(index, 9) * reasons.length)] : null,
        country: countries[Math.floor(seeded(index, 10) * countries.length)], merchant: "Atlas Commerce", category: categories[Math.floor(seeded(index, 11) * categories.length)],
      });
    }
  }
  return result;
}

export const mockPayments = buildPayments();

export class MockPaymentService implements PaymentService {
  async getPayments(filters: Partial<PaymentFilters> = {}) {
    return mockPayments.filter((payment) => {
      const date = payment.transactionDate.slice(0, 10);
      return (!filters.startDate || date >= filters.startDate) && (!filters.endDate || date <= filters.endDate)
        && (!filters.status || filters.status === "all" || payment.status === filters.status)
        && (!filters.method || filters.method === "all" || payment.method === filters.method)
        && (!filters.provider || filters.provider === "all" || payment.provider === filters.provider)
        && (!filters.currency || filters.currency === "all" || payment.currency === filters.currency)
        && (!filters.country || filters.country === "all" || payment.country === filters.country);
    });
  }
}
export const paymentService: PaymentService = new MockPaymentService();
