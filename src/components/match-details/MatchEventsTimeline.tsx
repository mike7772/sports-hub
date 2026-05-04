import ballIcon from '../../assets/ball.svg';
import cornerIcon from '../../assets/corner.svg';
import injuryIcon from '../../assets/injury.svg';
import postIcon from '../../assets/post.svg';

/** Center column aligns all event types around the clock pill */
export const timelineRowGrid = 'grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-2';

/** Line from content toward the centered minute badge */
export function TimelineConnector({ className }: { className?: string }) {
  return (
    <span
      className={`h-px min-w-[10px] max-w-[24px] flex-1 bg-slate-600/85 ${className ?? ''}`}
      aria-hidden
    />
  );
}

export function NeutralMinutePill({ minute }: { minute: string }) {
  return (
    <span className="inline-flex min-h-[28px] min-w-[44px] items-center justify-center rounded-full bg-[#222946] px-3 py-1 text-xs font-normal leading-none text-slate-100">
      {minute}
    </span>
  );
}

export function GoalMinutePill({ minute }: { minute: string }) {
  return (
    <span className="inline-flex min-h-[28px] min-w-[44px] items-center justify-center rounded-full bg-[#00FFA5] px-3 py-1 text-xs font-medium leading-none tracking-tight text-[#111827] shadow-sm">
      {minute}
    </span>
  );
}

export function PhaseSeparatorRow({ label }: { label: string }) {
  return (
    <div className="relative flex items-center justify-center py-3" role="separator" aria-label={label}>
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-slate-600/60" aria-hidden />
      <span className="relative z-[1] bg-[#1D1E2B] px-4 text-[13px] font-normal leading-none text-slate-400">{label}</span>
    </div>
  );
}

export function GoalBallIcon({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full ${className ?? ''}`}
      aria-hidden="true"
    >
      <img src={ballIcon} alt="" className="h-[14px] w-[14px] object-contain" />
    </span>
  );
}

export function CornerFlagIcon({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${className ?? ''}`} aria-hidden>
      <img src={cornerIcon} alt="" className="h-[14px] w-[14px] object-contain" />
    </span>
  );
}

export function InjuryIcon({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${className ?? ''}`} aria-hidden>
      <img src={injuryIcon} alt="" className="h-[14px] w-[14px] object-contain" />
    </span>
  );
}

/** Ball + post graphic for “hit the post” timeline rows. */
export function PostHitIcon({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${className ?? ''}`} aria-hidden>
      <img src={postIcon} alt="" className="h-[18px] w-auto max-w-[26px] object-contain object-left" />
    </span>
  );
}

/** Referee-card proportions; avoids OS emoji tint (often wrong yellow on dark UIs). */
export function DisciplineCardIcon({ type }: { type: 'yellow' | 'red' }) {
  const tint =
    type === 'yellow'
      ? 'bg-[#FFCC00] shadow-[inset_0_-1px_0_rgba(0,0,0,0.15)] ring-1 ring-black/25'
      : 'bg-[#E5253A] shadow-[inset_0_-1px_0_rgba(0,0,0,0.2)] ring-1 ring-black/30';

  return <span className={`inline-block h-4 w-[11px] shrink-0 rounded-[2px] ${tint}`} aria-hidden />;
}

export function SubstitutionArrows() {
  return (
    <span className="inline-flex items-end gap-[1px]" aria-hidden="true">
      <svg viewBox="0 0 12 16" className="h-3 w-[10px] shrink-0 text-rose-400" fill="none">
        <path d="M6 2v10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M2 7l4-4 4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 12 16" className="h-3 w-[10px] shrink-0 text-emerald-400" fill="none">
        <path d="M6 14V4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M2 9l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
