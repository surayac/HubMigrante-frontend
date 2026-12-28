import { Check } from "lucide-react";

export default function StepsPreview() {
  return (
    <section
      className="border-2 border-ink rounded-lg p-5 md:p-6 flex flex-col gap-3"
      aria-labelledby="steps-preview-heading"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="steps-preview-heading" className="font-bold text-xl">
          Your next steps
        </h2>
        <span className="text-sm text-muted">Preview · example plan</span>
      </div>

      <ul className="flex flex-col gap-3">
        <li className="flex items-center gap-3 px-3.5 py-3 rounded-lg bg-brand-pale">
          <span className="w-6 h-6 rounded-full bg-brand flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} className="text-white" aria-hidden="true" />
          </span>
          <span className="text-muted line-through">Book your consulate appointment</span>
          <span className="sr-only">(done)</span>
        </li>

        <li className="flex items-center gap-3 px-3.5 py-3 rounded-lg bg-sand-soft">
          <span className="w-6 h-6 rounded-full border-2 border-ink shrink-0" aria-hidden="true" />
          <span className="flex-1 flex flex-col">
            <span className="font-bold">Proof of income</span>
            <span className="text-sm text-muted">2 of 3 papers ready</span>
          </span>
          <span className="text-xs font-bold text-ink bg-sand px-2.5 py-1 rounded-md">Next</span>
        </li>

        <li className="flex items-center gap-3 px-3.5 py-3 rounded-lg border border-brand-soft">
          <span className="w-6 h-6 rounded-full border-2 border-muted shrink-0" aria-hidden="true" />
          <span className="text-muted">Health insurance certificate</span>
        </li>
      </ul>
    </section>
  );
}
