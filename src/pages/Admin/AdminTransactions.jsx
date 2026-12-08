
import { ReceiptText } from "lucide-react";

export default function AdminTransactions() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-emerald-700">
          Payments
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          All transactions
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review payments made by customers across your courses.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
            <ReceiptText size={26} />
          </div>
          <h2 className="mt-5 text-xl font-bold">
            Connect your payment records
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            This page will display real transaction IDs, customer details,
            course names, payment amounts, statuses, and dates after we
            connect it to your Spring Boot payment repository.
          </p>
        </div>
      </section>
    </div>
  );
}
