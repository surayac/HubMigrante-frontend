function ComingSoon() {
  return (
    <span className="self-start text-xs font-bold uppercase tracking-wide bg-white/90 text-ink px-2 py-1 rounded-md">
      Coming soon
    </span>
  );
}

export default function StartDoors({ onStart }) {
  return (
    <div className="grid gap-4 md:grid-cols-3 md:gap-5">
      <button
        onClick={onStart}
        className="flex flex-col gap-1.5 text-left px-6 py-5 rounded-lg bg-ink text-white
                   hover:bg-brand-dark transition-colors cursor-pointer
                   focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-soft"
      >
        <span className="font-display font-bold text-xl">Not sure which visa?</span>
        <span className="text-[15px] leading-relaxed text-brand-soft">
          Answer a few questions and see which path may fit you.
        </span>
      </button>

      <div className="flex flex-col gap-1.5 px-6 py-5 rounded-lg bg-brand-mid text-white">
        <ComingSoon />
        <span className="font-display font-bold text-xl">Already know your visa?</span>
        <span className="text-[15px] leading-relaxed">
          Get your steps and paperwork organised in one place.
        </span>
      </div>

      <div className="flex flex-col gap-1.5 px-6 py-5 rounded-lg bg-sand text-ink">
        <ComingSoon />
        <span className="font-display font-bold text-xl">Just arrived in Spain?</span>
        <span className="text-[15px] leading-relaxed">
          See what to do in your first weeks, office by office.
        </span>
      </div>
    </div>
  );
}
