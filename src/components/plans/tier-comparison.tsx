import { Check, Minus } from "lucide-react";
import { tierComparisonRows } from "@/lib/site-content";

export function TierComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className="w-full min-w-[480px] text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="px-4 py-3 text-left font-medium">Included in every module</th>
            <th className="px-4 py-3 text-center font-medium">Starter</th>
            <th className="px-4 py-3 text-center font-medium text-accent">
              Professional
            </th>
          </tr>
        </thead>
        <tbody>
          {tierComparisonRows.map((row) => (
            <tr key={row.label} className="border-b border-border last:border-0">
              <td className="px-4 py-3 text-muted-foreground">{row.label}</td>
              <td className="px-4 py-3 text-center">
                {row.starter ? (
                  <Check className="mx-auto size-4 text-accent" />
                ) : (
                  <Minus className="mx-auto size-4 text-muted-foreground/40" />
                )}
              </td>
              <td className="px-4 py-3 text-center">
                {row.professional ? (
                  <Check className="mx-auto size-4 text-accent" />
                ) : (
                  <Minus className="mx-auto size-4 text-muted-foreground/40" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
