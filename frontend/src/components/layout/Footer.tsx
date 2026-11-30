import { Container } from "@/components/ui/Container";

// Honest project footer only — no invented statistics, testimonials or logos (docs/frontend.md
// §5.1). The team names come from the repo's contributors; the supervisor is intentionally left
// out until a real name is confirmed, rather than invented.

// TODO(lane B): confirm the three team members and add the supervisor's name.
const TEAM = ["Abdul Rehman Antall", "Kainat Asghar", "Khadija Fatima"];
const SUPERVISOR = ""; // e.g. "Dr. …"; stays hidden while empty so nothing is made up.

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <Container className="grid gap-8 py-12 sm:grid-cols-2">
        <div>
          <p className="font-semibold">FourierLearn</p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Narrated, animated maths lessons that adapt to how confident you are.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <p className="font-medium">Project</p>
            <ul className="mt-2 space-y-1 text-muted-foreground">
              <li>FAST-NUCES Lahore</li>
              <li>Final Year Project</li>
            </ul>
          </div>
          <div>
            <p className="font-medium">Team</p>
            <ul className="mt-2 space-y-1 text-muted-foreground">
              {TEAM.map((name) => (
                <li key={name}>{name}</li>
              ))}
              {SUPERVISOR && <li className="mt-2">Supervisor: {SUPERVISOR}</li>}
            </ul>
          </div>
        </div>
      </Container>

      <Container className="border-t border-border py-6 text-xs text-muted-foreground">
        © FourierLearn · Final Year Project
      </Container>
    </footer>
  );
}
