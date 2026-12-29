import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";

export interface WelcomeScreenProps {
  onStart: () => void;
}

const ASSESSMENT_DETAILS = ["30 questions", "7-10 minutes", "Instant results"] as const;

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="mx-auto flex min-h-[72dvh] max-w-4xl flex-col items-center justify-center px-4 py-12 text-center"
    >
      <p className="mb-4 font-heading text-sm font-semibold tracking-[0.14em] text-brand-aqua uppercase sm:text-base">
        behavioral analysis assessment
      </p>

      <h1
        id="welcome-heading"
        className="mb-6 font-heading text-5xl leading-[0.95] font-bold tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl"
      >
        Decode what drives your people
      </h1>

      <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Understand your behavioural traits through a short personality assessment designed to reveal
        your unique profile.
      </p>

      <ul
        aria-label="Assessment details"
        className="mb-8 flex flex-wrap items-center justify-center gap-3"
      >
        {ASSESSMENT_DETAILS.map((detail) => (
          <li key={detail}>
            <Badge
              variant="outline"
              className="rounded-full border-brand-aqua/25 bg-brand-aqua/5 px-5 py-2.5 font-heading text-sm font-medium text-foreground"
            >
              {detail}
            </Badge>
          </li>
        ))}
      </ul>

      <Button
        type="button"
        size="lg"
        onClick={onStart}
        className="insight-cta-gradient h-12 min-w-60 rounded-full border border-brand-sky font-heading text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 hover:shadow-[0_0.75rem_2rem_rgba(56,189,248,0.28)] active:scale-[0.98]"
      >
        Start Assessment
      </Button>
    </section>
  );
}
