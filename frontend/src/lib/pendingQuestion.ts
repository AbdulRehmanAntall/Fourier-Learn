// A question a logged-out visitor typed on the landing page, parked in sessionStorage while they
// sign up or log in, then picked up once they reach /home so the lesson generates straight away
// (PROMPTS.md Prompt 2). sessionStorage (not localStorage) so it is scoped to the tab and clears
// itself when the tab closes; it holds only the question text the visitor typed, nothing about them.

const KEY = "fl-pending-question";

export function savePendingQuestion(query: string): void {
  try {
    sessionStorage.setItem(KEY, query);
  } catch {
    // Storage can be blocked (private mode); the flow still works, just without the hand-off.
  }
}

/** Returns the saved question without clearing it, so a screen can decide what to show (for example
 * the diagnostic "all set" button label) before /home actually picks it up and generates it. */
export function peekPendingQuestion(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Returns the saved question and clears it, so it is generated once and never replayed. */
export function takePendingQuestion(): string | null {
  try {
    const value = sessionStorage.getItem(KEY);
    if (value !== null) sessionStorage.removeItem(KEY);
    return value;
  } catch {
    return null;
  }
}
