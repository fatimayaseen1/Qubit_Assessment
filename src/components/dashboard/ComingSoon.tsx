import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";

/** Temporary placeholder while a dashboard page is being built. */
export function ComingSoon({ label }: { label: string }) {
  return (
    <Card className="grid min-h-[320px] place-items-center border-dashed text-center">
      <div>
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-blush-100 text-blush-600">
          <Sparkles className="size-5" />
        </span>
        <p className="mt-4 font-medium text-plum-900">{label} is on its way</p>
        <p className="mt-1 text-sm text-plum-500">This section is being polished.</p>
      </div>
    </Card>
  );
}
