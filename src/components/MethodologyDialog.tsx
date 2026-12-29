import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";

export interface MethodologyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DIMENSIONS = [
  "Planning",
  "Logical thinking",
  "Empathy",
  "Impulsiveness",
  "Sociability",
] as const;

export function MethodologyDialog({ open, onOpenChange }: MethodologyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-border bg-popover/95 backdrop-blur-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Methodology</DialogTitle>
          <DialogDescription>
            How your responses are weighted and translated into a behavioural profile.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Your assessment is analysed using a weighted scoring model designed to identify patterns
            in your responses.
          </p>

          <div className="flex flex-col gap-2">
            <p>Each answer contributes differently to several behavioural dimensions:</p>
            <ul className="list-disc pl-5 text-foreground">
              {DIMENSIONS.map((dimension) => (
                <li key={dimension}>{dimension}</li>
              ))}
            </ul>
          </div>

          <p>
            As you progress through the assessment, these dimensions are continually updated to
            build your behavioural profile. Your final report provides personalised feedback based
            on your highest-scoring characteristics.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
