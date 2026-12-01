import { Avatar } from "@/components/ui/Avatar";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import type { Order, OrderStatus } from "@/data/analytics";
import { formatCurrency } from "@/lib/utils";

const statusStyles: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  paid: { label: "Paid", tone: "success" },
  shipped: { label: "Shipped", tone: "plum" },
  processing: { label: "Processing", tone: "champagne" },
  refunded: { label: "Refunded", tone: "danger" },
};

export function RecentOrders({ orders, subtitle = "Latest purchases across your stores" }: { orders: Order[]; subtitle?: string }) {
  return (
    <section className="rounded-3xl border border-plum-100 bg-ivory p-5 shadow-soft sm:p-6" aria-labelledby="orders-title">
      <h3 id="orders-title" className="text-base font-semibold text-plum-900">
        Recent orders
      </h3>
      <p className="mt-1 text-sm text-plum-500">{subtitle}</p>

      <div className="-mx-5 mt-5 sm:-mx-6">
        <table className="w-full table-fixed text-sm">
          <thead>
            <tr className="border-b border-plum-100 text-left text-xs text-plum-400">
              <th className="px-5 pb-3 font-medium sm:px-6">Customer</th>
              <th className="hidden w-44 px-3 pb-3 font-medium sm:table-cell">Order</th>
              <th className="w-[6.5rem] px-2 pb-3 font-medium sm:w-32 sm:px-3">Status</th>
              <th className="w-[4.75rem] px-5 pb-3 text-right font-medium sm:w-28 sm:px-6">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-plum-50">
            {orders.map((order) => {
              const status = statusStyles[order.status];
              return (
                <tr key={order.id} className="transition-colors hover:bg-cream/70">
                  <td className="py-3 pr-2 pl-5 sm:px-6">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <Avatar name={order.customer} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-plum-900">{order.customer}</p>
                        <p className="truncate text-xs text-plum-400">
                          {order.city}
                          <span className="sm:hidden">
                            {" "}
                            · {order.id} · {order.items} {order.items === 1 ? "item" : "items"}
                          </span>
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-3 py-3 sm:table-cell">
                    <p className="font-medium text-plum-700 tabular-nums">{order.id}</p>
                    <p className="text-xs text-plum-400">
                      {order.items} {order.items === 1 ? "item" : "items"} · {order.time}
                    </p>
                  </td>
                  <td className="px-2 py-3 sm:px-3">
                    <Badge tone={status.tone} dot>
                      {status.label}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-right font-semibold text-plum-900 tabular-nums sm:px-6">
                    {formatCurrency(order.total)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
