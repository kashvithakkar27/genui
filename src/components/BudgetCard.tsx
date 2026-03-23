import { Wallet, TrendingDown, IndianRupee } from "lucide-react";

interface BudgetCategory {
  name: string;
  budgetAmount: string;
  midAmount: string;
  luxuryAmount: string;
}

interface Budget {
  destination: string;
  days: number;
  categories: BudgetCategory[];
  totalBudget: string;
  totalMid: string;
  totalLuxury: string;
  savingTips: string[];
}

export function BudgetCard({ budget }: { budget: Budget }) {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600/20 to-green-600/10 px-5 py-3 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
            <Wallet className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-xs text-emerald-400 uppercase tracking-wider">
              Estimated Budget
            </span>
            <h4 className="font-semibold text-white">
              {budget.destination} &middot; {budget.days} Days
            </h4>
          </div>
        </div>
      </div>

      <div className="p-5">
        {/* Budget table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-3 font-medium">Category</th>
                <th className="text-right pb-3 font-medium">
                  <span className="text-green-400">Budget</span>
                </th>
                <th className="text-right pb-3 font-medium">
                  <span className="text-blue-400">Mid-Range</span>
                </th>
                <th className="text-right pb-3 font-medium">
                  <span className="text-purple-400">Luxury</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {budget.categories.map((cat, i) => (
                <tr
                  key={i}
                  className="border-t border-[var(--card-border)]"
                >
                  <td className="py-2.5 text-white">{cat.name}</td>
                  <td className="py-2.5 text-right text-green-400">
                    {cat.budgetAmount}
                  </td>
                  <td className="py-2.5 text-right text-blue-400">
                    {cat.midAmount}
                  </td>
                  <td className="py-2.5 text-right text-purple-400">
                    {cat.luxuryAmount}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[var(--card-border)] font-semibold">
                <td className="pt-3 text-white flex items-center gap-1">
                  <IndianRupee className="w-3.5 h-3.5" /> Total
                </td>
                <td className="pt-3 text-right text-green-400">
                  {budget.totalBudget}
                </td>
                <td className="pt-3 text-right text-blue-400">
                  {budget.totalMid}
                </td>
                <td className="pt-3 text-right text-purple-400">
                  {budget.totalLuxury}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Saving tips */}
        <div className="mt-4 pt-3 border-t border-[var(--card-border)]">
          <p className="text-xs text-[var(--muted)] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <TrendingDown className="w-3.5 h-3.5" /> Money Saving Tips
          </p>
          <ul className="space-y-1.5">
            {budget.savingTips.map((tip, i) => (
              <li
                key={i}
                className="text-xs text-emerald-400/80 flex items-start gap-2"
              >
                <span className="mt-1 w-1 h-1 rounded-full bg-emerald-400 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
