"use client";

import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";

import type { Schemas } from "@/lib/api/client";

import { Captions } from "./Captions";
import { ChipBar } from "./ChipBar";
import { ChipOverlay } from "./ChipOverlay";
import { Controls, type ModuleStrip } from "./Controls";
import { ImLostButton } from "./ImLostButton";
import { ReplayDefinitions } from "./ReplayDefinitions";
import { chipsAt, forward, rewind, type BeatPosition, useTimeline } from "./useTimeline";
import { VideoStage, type VideoStageHandle } from "./VideoStage";

// Plays one variant of a module: the video stage, captions and controls, with the keyboard
// shortcuts of docs/frontend.md §6.5. The settings belong to whoever renders it (LessonPlayer),
// so the rate and captions carry over between modules.

export type PlayerSettings = { rate: number; volume: number; muted: boolean; captions: boolean };

export const DEFAULT_SETTINGS: PlayerSettings = {
  rate: 1,
  volume: 1,
  muted: false,
  captions: true,
};

/** What the player reports while a lesson is tracked (event logging, saving the position). The
 * "student" methods are called from the controls and shortcuts, never from <video> events, so
 * pauses and seeks the player makes itself are not mistaken for the student (§6.10). */
export type PlaybackTracker = {
  progress(position: BeatPosition): void;
  playingChanged(playing: boolean): void;
  studentSeeked(from: BeatPosition, to: BeatPosition): void;
  studentPaused(at: BeatPosition): void;
  studentResumed(): void;
  speedChanged(at: BeatPosition, fromRate: number, toRate: number): void;
  chipOpened(at: BeatPosition, term: string): void;
};

/** How an "I'm Lost" press turned out. `substituting` means the page has taken over: it shows
 * `overlay` until the simpler variant is ready or the student keeps watching. */
export type ImLostOutcome =
  | { kind: "substituting" }
  | { kind: "replay"; beat: number; workedExampleAdded: boolean }
  | { kind: "failed"; message: string };

const NOTICE_MS = 6000;

type Props = {
  manifest: Schemas["ModuleManifest"];
  settings: PlayerSettings;
  onSettingsChange(settings: PlayerSettings): void;
  start?: BeatPosition;
  /** Try to start playing at once. The browser may refuse; the stage then shows a Play button. */
  autoPlay?: boolean;
  /** A large button over the video until playback starts, e.g. "Resume" after a reload. */
  startPrompt?: string;
  /** Left of the header, e.g. "Module 2 · Gradient of a curve". Kept for the dev module viewer; the
   * lesson player now shows the breadcrumb in the chrome instead. */
  heading?: ReactNode;
  /** The current module's title, shown next to the time in the in-frame controls. */
  moduleTitle?: string;
  /** The lesson's modules, for the segmented scrubber (one segment per module). */
  moduleStrip?: ModuleStrip;
  /** Whether the next module is ready, so the "Next module" button can enable. */
  nextReady?: boolean;
  /** Advance to the next module (ends the current one, which proceeds through checks/branch). */
  onNext?(): void;
  /** Show concept chips. Their definitions need a logged-in student, and study mode has none. */
  chips?: boolean;
  tracker?: PlaybackTracker;
  /** Shows the "I'm Lost" button. Study mode and the developer viewer have none. */
  onImLost?(at: BeatPosition): Promise<ImLostOutcome>;
  /** Covers the player and locks it, keeping the video in place behind it. When it goes away
   * the video plays on from where it stopped. */
  overlay?: ReactNode;
  /** A message above the video. */
  banner?: ReactNode;
  onModuleEnded?(): void;
};

export function ModulePlayer({
  manifest,
  settings,
  onSettingsChange,
  start,
  autoPlay = false,
  startPrompt,
  moduleTitle,
  moduleStrip,
  nextReady,
  onNext,
  chips = false,
  tracker,
  onImLost,
  overlay,
  banner,
  onModuleEnded,
}: Props) {
  const timeline = useTimeline(manifest);
  const first = start ?? { beat: manifest.beats[0].index, time_s: 0 };
  const stage = useRef<VideoStageHandle>(null);
  const container = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(first);
  const [playing, setPlaying] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [openChip, setOpenChip] = useState<string | null>(null);
  const [pressingImLost, setPressingImLost] = useState(false);
  const [replayBeat, setReplayBeat] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Controls fade out after 2.5s of no pointer movement while playing (§6.5, PROMPTS.md Prompt 6).
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = overlay != null;
  const wasLocked = useRef(false);
  const { rate, volume, muted, captions } = settings;
  const change = (next: Partial<PlayerSettings>) => onSettingsChange({ ...settings, ...next });

  // Show the controls, and schedule them to hide again while playing. Called from a pointer move,
  // a focus, and every play/pause change (so paused controls stay up). Timers, not effects.
  function showControls(keepPlaying = playing) {
    setControlsVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (keepPlaying) hideTimer.current = setTimeout(() => setControlsVisible(false), 2500);
  }

  const beat = manifest.beats.find((b) => b.index === position.beat);
  const replayTerms = [
    ...new Set(manifest.beats.find((b) => b.index === replayBeat)?.chips.map((c) => c.term)),
  ];

  function togglePlay() {
    if (playing) {
      tracker?.studentPaused(position);
      stage.current?.pause();
    } else {
      tracker?.studentResumed();
      stage.current?.play();
    }
  }

  function seekTo(target: BeatPosition) {
    tracker?.studentSeeked(position, target);
    stage.current?.seek(target);
  }

  const back10 = () => seekTo(rewind(timeline, position));
  const on10 = () => seekTo(forward(timeline, position));

  // The pause and the jump are the player's own, so they go straight to the stage and are not
  // logged (§6.10). A pause the student had already made ends here: its length is known.
  async function pressImLost() {
    if (!onImLost || pressingImLost || locked) return;
    const wasPlaying = playing;
    setPressingImLost(true);
    tracker?.studentResumed();
    stage.current?.pause();
    const outcome = await onImLost(position);
    setPressingImLost(false);
    if (outcome.kind === "replay") {
      stage.current?.playFrom({ beat: outcome.beat, time_s: 0 });
      setReplayBeat(outcome.beat);
      if (outcome.workedExampleAdded) setNotice("We'll add a worked example after this module.");
    } else if (outcome.kind === "failed") {
      setNotice(outcome.message);
      if (wasPlaying) stage.current?.play();
    }
  }

  function toggleMute() {
    // Unmuting at volume 0 would stay silent, so bring the sound back too.
    if (volume === 0) change({ volume: 1, muted: false });
    else change({ muted: !muted });
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen();
    // The whole player, not the <video>, so captions and controls stay visible (§4.4.2).
    else void container.current?.requestFullscreen();
  }

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === container.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const startOnMount = useEffectEvent(() => {
    if (autoPlay) stage.current?.play();
  });
  useEffect(() => startOnMount(), []);

  useEffect(() => {
    if (wasLocked.current && !locked) stage.current?.play();
    wasLocked.current = locked;
  }, [locked]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), NOTICE_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => () => void (hideTimer.current && clearTimeout(hideTimer.current)), []);

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (locked || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement;
    // Never while typing, and leave Space and Enter to a focused button (it presses itself).
    if (target.closest("input, textarea, select, [contenteditable='true']")) return;
    if ((event.key === " " || event.key === "Enter") && target.closest("button")) return;
    switch (event.key.toLowerCase()) {
      case " ":
      case "k":
        togglePlay();
        break;
      case "j":
      case "arrowleft":
        back10();
        break;
      case "arrowright":
        on10();
        break;
      case "c":
        change({ captions: !captions });
        break;
      case "m":
        toggleMute();
        break;
      case "f":
        toggleFullscreen();
        break;
      case "l":
        if (!onImLost) return;
        void pressImLost();
        break;
      default:
        return;
    }
    // Space and the arrows would otherwise scroll the page.
    event.preventDefault();
  });
  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return (
    <div
      ref={container}
      className={`flex flex-col gap-3.5 lg:min-h-0 lg:flex-1 ${fullscreen ? "h-full bg-black p-4" : ""}`}
    >
      {banner}

      {/* At 1024px+ (and in fullscreen) the frame fills the remaining height while keeping 16:9 via
          container queries; below that the page scrolls and the frame is simply full width. */}
      <div
        className={`flex justify-center ${
          fullscreen
            ? "min-h-0 flex-1 items-center [container-type:size]"
            : "lg:min-h-0 lg:flex-1 lg:items-center lg:[container-type:size]"
        }`}
        onMouseMove={() => showControls()}
      >
        <div
          className={`relative aspect-[16/9] overflow-hidden rounded-[16px] bg-video-bg shadow-[0_0_0_1px_var(--border),0_30px_80px_-30px_rgba(91,124,255,0.35)] ${
            fullscreen
              ? "w-[min(100cqw,calc(100cqh*16/9))]"
              : "w-full lg:w-[min(100cqw,calc(100cqh*16/9))]"
          }`}
        >
          <VideoStage
            ref={stage}
            manifest={manifest}
            start={first}
            rate={rate}
            volume={volume}
            muted={muted}
            onProgress={(next) => {
              setPosition(next);
              tracker?.progress(next);
            }}
            onPlayingChange={(value) => {
              setPlaying(value);
              tracker?.playingChanged(value);
              showControls(value);
            }}
            onModuleEnded={() => onModuleEnded?.()}
            startPrompt={startPrompt}
            className="absolute inset-0 h-full w-full"
          />

          {replayTerms.length > 0 && (
            <div className="absolute right-3 top-3 z-10 max-w-[280px]">
              <ReplayDefinitions terms={replayTerms} onClose={() => setReplayBeat(null)} />
            </div>
          )}

          <div
            onFocusCapture={() => showControls()}
            className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 transition-opacity duration-300 ${
              controlsVisible ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Controls
              timeline={timeline}
              position={position}
              playing={playing}
              rate={rate}
              muted={muted}
              captions={captions}
              fullscreen={fullscreen}
              moduleTitle={moduleTitle}
              strip={moduleStrip}
              onPlayPause={togglePlay}
              onSeek={seekTo}
              onRewind={back10}
              onForward={on10}
              onRate={(next) => {
                tracker?.speedChanged(position, rate, next);
                change({ rate: next });
              }}
              onMute={toggleMute}
              onCaptions={() => change({ captions: !captions })}
              onFullscreen={toggleFullscreen}
            />
          </div>

          {notice && (
            <p
              role="status"
              className="absolute left-1/2 top-4 z-20 w-max max-w-[90%] -translate-x-1/2 rounded-full bg-black/85 px-4 py-2 text-center text-sm text-white"
            >
              {notice}
            </p>
          )}

          {overlay}
        </div>
      </div>

      {captions && <Captions beat={beat} time_s={position.time_s} />}

      <div className="flex min-h-[46px] flex-none flex-wrap items-center gap-2.5">
        {chips && (
          <div className="relative flex min-w-0 flex-wrap items-center gap-2">
            <span className="mr-1 text-[13px] text-ink-soft">Concepts</span>
            <ChipBar
              chips={beat ? chipsAt(beat, position.time_s) : []}
              open={openChip}
              onToggle={(term) => {
                if (openChip !== term) tracker?.chipOpened(position, term);
                setOpenChip(openChip === term ? null : term);
              }}
            />
            {openChip && <ChipOverlay term={openChip} onClose={() => setOpenChip(null)} />}
          </div>
        )}

        <div className="ml-auto flex items-center gap-2.5">
          {onImLost && (
            <ImLostButton disabled={pressingImLost || locked} onPress={() => void pressImLost()} />
          )}
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              disabled={!nextReady}
              title={nextReady ? undefined : "The next module is still building"}
              className="flex h-[46px] shrink-0 items-center gap-2 rounded-12 border border-line-strong bg-surface px-[18px] text-[15px] font-semibold text-ink transition-colors hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
            >
              Next module
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
