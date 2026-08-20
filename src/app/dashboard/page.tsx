import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { paymentService } from "@/lib/payments/mock-service";
export default async function DashboardPage() { const payments = await paymentService.getPayments(); return <DashboardShell payments={payments} />; }
