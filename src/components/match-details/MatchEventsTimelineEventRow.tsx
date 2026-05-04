import type { MatchTimelineEvent } from '../../hooks/useMatchDetails';
import { EVENT_TYPE_LABELS } from '../../constants/matchDetails';
import {
  cleanEventText,
  extractMinute,
  parseGoalPlayers,
  parseHitPost,
  parseInjury,
  parseSubstitution,
} from '../../utils/matchDetails';
import {
  CornerFlagIcon,
  DisciplineCardIcon,
  GoalBallIcon,
  GoalMinutePill,
  InjuryIcon,
  NeutralMinutePill,
  PostHitIcon,
  SubstitutionArrows,
  TimelineConnector,
  timelineRowGrid,
} from './MatchEventsTimeline';

export function EventRow({ event }: { event: MatchTimelineEvent }) {
  const minute = extractMinute(event.text) ?? '--';

  if (event.type === 'goal') {
    const parsed = parseGoalPlayers(event);
    const scorerName = parsed?.scorer ?? (cleanEventText(event.text) || '—');
    const assistName = parsed?.assist;

    const scorerStack = (
      <div className={`flex flex-col gap-0.5 leading-tight ${event.side === 'home' ? 'items-end text-right' : 'items-start text-left'}`}>
        <span className="text-[15px] font-medium text-white">{scorerName}</span>
        {assistName ? <span className="text-[13px] font-normal text-slate-500">{assistName}</span> : null}
      </div>
    );

    const minutePill = <GoalMinutePill minute={minute} />;
    const connector = <TimelineConnector />;

    if (event.side === 'away') {
      return (
        <article className={timelineRowGrid}>
          <div className="text-transparent">.</div>
          <div className="flex justify-center self-center">{minutePill}</div>
          <div className="min-w-0">
            <div className="flex items-center justify-start gap-1.5">
              {connector}
              <GoalBallIcon />
              {scorerStack}
            </div>
          </div>
        </article>
      );
    }

    return (
      <article className={timelineRowGrid}>
        <div className="min-w-0">
          <div className="flex items-center justify-end gap-1.5">
            {scorerStack}
            <GoalBallIcon />
            {connector}
          </div>
        </div>
        <div className="flex justify-center self-center">{minutePill}</div>
        <div className="text-transparent">.</div>
      </article>
    );
  }

  if (event.type === 'substitution') {
    const players = parseSubstitution(event);
    const playerIn = players?.playerIn ?? '—';
    const playerOut = players?.playerOut ?? '—';

    const names = (
      <div className={`flex flex-col gap-0.5 leading-tight ${event.side === 'home' ? 'items-end text-right' : 'items-start text-left'}`}>
        <span className="text-[15px] font-normal text-white">{playerIn}</span>
        <span className="text-[13px] text-slate-500">{playerOut}</span>
      </div>
    );

    const subConnector = <TimelineConnector />;

    return (
      <article className={timelineRowGrid}>
        <div className={`min-w-0 ${event.side === 'home' ? '' : 'text-transparent'}`}>
          {event.side === 'home' ? (
            <div className="flex items-center justify-end gap-1.5">
              {names}
              <SubstitutionArrows />
              {subConnector}
            </div>
          ) : (
            '.'
          )}
        </div>

        <div className="flex justify-center self-center">
          <NeutralMinutePill minute={minute} />
        </div>

        <div className={`min-w-0 ${event.side === 'away' ? '' : 'text-transparent'}`}>
          {event.side === 'away' ? (
            <div className="flex items-center justify-start gap-1.5">
              {subConnector}
              <SubstitutionArrows />
              {names}
            </div>
          ) : (
            '.'
          )}
        </div>
      </article>
    );
  }

  if (event.type === 'corner') {
    const detailText = cleanEventText(event.text) || EVENT_TYPE_LABELS.corner;
    const minutePill = <NeutralMinutePill minute={minute} />;
    const connector = <TimelineConnector />;
    const label = <span className="text-[15px] font-normal text-white">{detailText}</span>;

    if (event.side === 'away') {
      return (
        <article className={timelineRowGrid}>
          <div className="text-transparent">.</div>
          <div className="flex justify-center self-center">{minutePill}</div>
          <div className="min-w-0">
            <div className="flex items-center justify-start gap-1.5">
              {connector}
              <CornerFlagIcon />
              {label}
            </div>
          </div>
        </article>
      );
    }

    return (
      <article className={timelineRowGrid}>
        <div className="min-w-0">
          <div className="flex items-center justify-end gap-1.5">
            {label}
            <CornerFlagIcon />
            {connector}
          </div>
        </div>
        <div className="flex justify-center self-center">{minutePill}</div>
        <div className="text-transparent">.</div>
      </article>
    );
  }

  if (event.type === 'injury') {
    const parsed = parseInjury(event);
    const playerName = parsed?.playerName ?? cleanEventText(event.text) ?? '—';
    const minutePill = <NeutralMinutePill minute={minute} />;
    const connector = <TimelineConnector />;

    const textStack = (
      <div className={`flex flex-col gap-0.5 leading-tight ${event.side === 'home' ? 'items-end text-right' : 'items-start text-left'}`}>
        <span className="text-[15px] font-normal text-white">{playerName}</span>
        <span className="text-[13px] font-normal text-slate-500">Injured</span>
      </div>
    );

    if (event.side === 'away') {
      return (
        <article className={timelineRowGrid}>
          <div className="text-transparent">.</div>
          <div className="flex justify-center self-center">{minutePill}</div>
          <div className="min-w-0">
            <div className="flex items-center justify-start gap-1.5">
              {connector}
              <InjuryIcon />
              {textStack}
            </div>
          </div>
        </article>
      );
    }

    return (
      <article className={timelineRowGrid}>
        <div className="min-w-0">
          <div className="flex items-center justify-end gap-1.5">
            {textStack}
            <InjuryIcon />
            {connector}
          </div>
        </div>
        <div className="flex justify-center self-center">{minutePill}</div>
        <div className="text-transparent">.</div>
      </article>
    );
  }

  if (event.type === 'hitPost') {
    const parsed = parseHitPost(event);
    const playerName = parsed?.playerName ?? cleanEventText(event.text) ?? '—';
    const minutePill = <NeutralMinutePill minute={minute} />;
    const connector = <TimelineConnector />;
    const nameEl = (
      <span className="min-w-0 truncate text-[15px] font-normal leading-tight text-white">{playerName}</span>
    );

    if (event.side === 'away') {
      return (
        <article className={timelineRowGrid}>
          <div className="text-transparent">.</div>
          <div className="flex justify-center self-center">{minutePill}</div>
          <div className="min-w-0">
            <div className="flex items-center justify-start gap-1.5">
              {connector}
              <PostHitIcon />
              {nameEl}
            </div>
          </div>
        </article>
      );
    }

    return (
      <article className={timelineRowGrid}>
        <div className="min-w-0">
          <div className="flex min-w-0 items-center justify-end gap-1.5">
            {nameEl}
            <PostHitIcon />
            {connector}
          </div>
        </div>
        <div className="flex justify-center self-center">{minutePill}</div>
        <div className="text-transparent">.</div>
      </article>
    );
  }

  if (event.type === 'yellow' || event.type === 'red') {
    const detail = cleanEventText(event.text) || EVENT_TYPE_LABELS[event.type];
    const minutePill = <NeutralMinutePill minute={minute} />;
    const connector = <TimelineConnector />;
    const marker = <DisciplineCardIcon type={event.type} />;
    const detailLabel = <span className="text-[15px] font-normal text-white">{detail}</span>;

    if (event.side === 'away') {
      return (
        <article className={timelineRowGrid}>
          <div className="text-transparent">.</div>
          <div className="flex justify-center self-center">{minutePill}</div>
          <div className="min-w-0">
            <div className="flex items-center justify-start gap-1.5">
              {connector}
              {marker}
              {detailLabel}
            </div>
          </div>
        </article>
      );
    }

    return (
      <article className={timelineRowGrid}>
        <div className="min-w-0">
          <div className="flex items-center justify-end gap-1.5">
            {detailLabel}
            {marker}
            {connector}
          </div>
        </div>
        <div className="flex justify-center self-center">{minutePill}</div>
        <div className="text-transparent">.</div>
      </article>
    );
  }

  throw new Error(`Unhandled timeline row type: ${String((event as MatchTimelineEvent).type)}`);
}
