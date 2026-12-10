import type { Schemas } from "@/lib/api/client";

import { stepAt } from "./useTimeline";

// The narration of the step being played, under the video (PROMPTS.md Prompt 6). Centred, 19px,
// --text-2. There are no word or phrase timings in the manifest, so the whole sentence is shown
// without a spoken-phrase highlight (see the summary TODO).
export function Captions({ beat, time_s }: { beat?: Schemas["BeatManifest"]; time_s: number }) {
  return (
    <p className="min-h-[2.75rem] px-1 text-center text-[19px] leading-normal text-ink-2">
      {beat && stepAt(beat, time_s).narration}
    </p>
  );
}
