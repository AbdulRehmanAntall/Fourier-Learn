"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

import {
  CaptionsIcon,
  ExitFullscreenIcon,
  ForwardIcon,
  FullscreenIcon,
  MutedIcon,
  PauseIcon,
  PlayIcon,
  RewindIcon,
  VolumeIcon,
} from "./icons";
import {
  formatTime,
  seekTarget,
  toModuleTime,
  type BeatPosition,
  type Timeline,
} from "./useTimeline";

// The player's control bar (PROMPTS.md Prompt 6), now rendered inside the video frame over a scrim.
// The scrubber shows one segment per module (lesson position), but only the current module's segment
// is seekable, which keeps the existing beat-level seek and all the viewing-signal logging intact.

export const SPEEDS = [0.75, 1, 1.25, 1.5];

/** The modules of the lesson, for the segmented bar. `current` is the one playing; `built[i]` marks
 * modules that have rendered (the rest are hatched). Optional: the dev viewer plays a lone module. */
export type ModuleStrip = { count: number; current: number; built: boolean[] };

type Props = {
  timeline: Timeline;
  position: BeatPosition;
  playing: boolean;
  rate: number;
  muted: boolean;
  captions: boolean;
  fullscreen: boolean;
  moduleTitle?: string;
  strip?: ModuleStrip;
  onPlayPause(): void;
  onSeek(position: BeatPosition): void;
  onRewind(): void;
  onForward(): void;
  onRate(rate: number): void;
  onMute(): void;
  onCaptions(): void;
  onFullscreen(): void;
};

export function Controls(props: Props) {
  const { timeline, position, playing, rate, muted, captions, fullscreen } = props;
  const now = toModuleTime(timeline, position);

  return (
    <div className="flex flex-col gap-1.5 text-white">
      <ModuleScrubber timeline={timeline} now={now} strip={props.strip} onSeek={props.onSeek} />
      <div className="flex items-center gap-1 text-sm">
        <IconBtn label={playing ? "Pause" : "Play"} onClick={props.onPlayPause}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </IconBtn>
        <IconBtn label="Back 10 seconds" onClick={props.onRewind}>
          <RewindIcon />
        </IconBtn>
        <IconBtn label="Forward 10 seconds" onClick={props.onForward}>
          <ForwardIcon />
        </IconBtn>
        <IconBtn label={muted ? "Unmute" : "Mute"} onClick={props.onMute}>
          {muted ? <MutedIcon /> : <VolumeIcon />}
        </IconBtn>
        <span className="ml-2 tabular-nums">
          {formatTime(now)}{" "}
          <span className="text-white/60">/ {formatTime(timeline.duration_s)}</span>
        </span>
        {props.moduleTitle && (
          <span className="ml-3 hidden truncate text-white/80 sm:inline">{props.moduleTitle}</span>
        )}
        <span className="ml-auto" />
        <SpeedMenu rate={rate} onRate={props.onRate} />
        <IconBtn label="Captions" pressed={captions} onClick={props.onCaptions}>
          <CaptionsIcon className={`size-5 ${captions ? "" : "opacity-50"}`} />
        </IconBtn>
        <IconBtn label={fullscreen ? "Exit fullscreen" : "Fullscreen"} onClick={props.onFullscreen}>
          {fullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
        </IconBtn>
      </div>
    </div>
  );
}

function IconBtn({
  label,
  pressed,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  onClick(): void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className="grid size-9 place-items-center rounded-lg text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
    >
      {children}
    </button>
  );
}

function SpeedMenu({ rate, onRate }: { rate: number; onRate(rate: number): void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Playback speed"
        className="rounded-md border border-white/30 px-2 py-1 text-[13px] font-semibold text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        {rate}×
      </button>
      {open && (
        <div
          role="menu"
          className="absolute bottom-full right-0 mb-2 flex flex-col overflow-hidden rounded-lg border border-white/15 bg-black/90 py-1"
        >
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              role="menuitemradio"
              aria-checked={s === rate}
              onClick={() => {
                onRate(s);
                setOpen(false);
              }}
              className={`px-4 py-1.5 text-left text-sm hover:bg-white/15 ${s === rate ? "font-semibold text-white" : "text-white/80"}`}
            >
              {s}×
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** One segment per module, equal widths (per-module durations are not available). The current
 * module's segment shows beat-level progress and is the only draggable one; a drag maps to a time
 * within the current module and seeks through the shared beat-level logic. */
function ModuleScrubber({
  timeline,
  now,
  strip,
  onSeek,
}: {
  timeline: Timeline;
  now: number;
  strip?: ModuleStrip;
  onSeek(position: BeatPosition): void;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const [scrub, setScrub] = useState<number | null>(null);
  const duration = timeline.duration_s;
  const shown = scrub ?? now;
  const fraction = duration > 0 ? Math.min(Math.max(shown / duration, 0), 1) : 0;

  const count = strip?.count ?? 1;
  const current = strip?.current ?? 0;
  const built = strip?.built ?? [true];

  function timeAt(event: PointerEvent) {
    const rect = bar.current!.getBoundingClientRect();
    return (Math.min(Math.max(event.clientX - rect.left, 0), rect.width) / rect.width) * duration;
  }
  function seek(t: number) {
    const target = seekTarget(timeline, t);
    if (target) onSeek(target);
  }
  function onKeyDown(event: KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowLeft: now - 5,
      ArrowRight: now + 5,
      Home: 0,
      End: duration,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    seek(moves[event.key]);
  }

  return (
    <div className="flex h-[18px] items-center gap-1">
      {Array.from({ length: count }).map((_, i) => {
        if (i < current) {
          return <span key={i} className="h-[5px] flex-1 rounded-full bg-primary" />;
        }
        if (i > current) {
          const hatched = !built[i];
          return (
            <span
              key={i}
              className="h-[5px] flex-1 rounded-full"
              style={
                hatched
                  ? {
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(255,255,255,.18) 0 6px, transparent 6px 10px)",
                    }
                  : { background: "rgba(255,255,255,.25)" }
              }
            />
          );
        }
        // The current module: a draggable mini-slider showing beat-level progress.
        return (
          <div
            key={i}
            ref={bar}
            role="slider"
            tabIndex={0}
            aria-label="Seek within this module"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(shown)}
            aria-valuetext={`${formatTime(shown)} of ${formatTime(duration)}`}
            onKeyDown={onKeyDown}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setScrub(timeAt(e));
            }}
            onPointerMove={(e) => scrub !== null && setScrub(timeAt(e))}
            onPointerUp={(e) => {
              seek(timeAt(e));
              setScrub(null);
            }}
            onPointerCancel={() => setScrub(null)}
            className="relative h-[5px] flex-1 cursor-pointer touch-none rounded-full bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-primary"
              style={{ width: `${fraction * 100}%` }}
            />
            <span
              className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgba(91,124,255,.45)]"
              style={{ left: `calc(${fraction * 100}% - 7px)` }}
            />
          </div>
        );
      })}
    </div>
  );
}
