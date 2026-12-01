import { Target } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

/** Member view: progress towards their store's monthly revenue goal. */
export function StoreGoal({ store, revenue, goal }: { store: string; revenue: number; goal: number }) {
  const progress = Math.min(revenue / goal, 1);
  const remaining = Math.max(goal - revenue, 0);

  return (
    <section className="rounded-3xl border border-plum-100 bg-ivory p-5 shadow-soft sm:p-6" aria-labelledby="goal-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="goal-title" className="text-base font-semibold text-plum-900">
            Monthly goal
          </h3>
          <p className="mt-1 text-sm text-plum-500">{store}</p>
        </div>
        <span className="grid size-10 place-items-center rounded-2xl bg-blush-100 text-blush-600">
          <Target className="size-5" />
        </span>
      </div>

      <p className="mt-6 text-4xl font-semibold tracking-tight text-plum-900">{Math.round(progress * 100)}%</p>
      <p className="mt-1 text-sm text-plum-500">
        {formatCurrency(revenue)} of {formatCurrency(goal)}
      </p>

      <div
        className="mt-5 h-2.5 rounded-full bg-blush-100"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={Math.round(revenue)}
        aria-label="Monthly goal progress"
      >
        <div className="h-full rounded-full bg-blush-500 transition-[width] duration-700" style={{ width: `${progress * 100}%` }} />
      </div>

      <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-sm text-plum-600">
        {remaining > 0 ? (
          <>
            <span className="font-semibold text-plum-900">{formatCurrency(remaining)}</span> to go. Your store is pacing
            ahead of last month.
          </>
        ) : (
          <>Goal reached — beautiful work this month ✨</>
        )}
      </p>
    </section>
  );
}
