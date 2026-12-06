import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/Button";
import type { CheckItem } from "@/lib/api/hooks/diagnostic";

import { OptionButton } from "./OptionButton";

// Shows one diagnostic question: the progress count, the question (with any KaTeX math), the options
// as big buttons, and Next (disabled until one is chosen). No correctness is shown; the diagnostic
// measures, it does not teach (docs/frontend.md §5.3).
export function QuestionCard({
  item,
  index,
  total,
  selected,
  onSelect,
  onNext,
  submitting,
}: {
  item: CheckItem;
  index: number;
  total: number;
  selected: string | null;
  onSelect: (option: string) => void;
  onNext: () => void;
  submitting: boolean;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-muted-foreground">
        Question {index} of {total}
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">
        <MathText text={item.question_text} />
      </h1>

      <div className="mt-6 flex flex-col gap-3">
        {item.options.map((option) => (
          <OptionButton
            key={option}
            selected={selected === option}
            onClick={() => onSelect(option)}
          >
            <MathText text={option} />
          </OptionButton>
        ))}
      </div>

      <Button className="mt-8" size="lg" onClick={onNext} disabled={!selected || submitting}>
        {submitting ? "Saving..." : "Next"}
      </Button>
    </div>
  );
}
