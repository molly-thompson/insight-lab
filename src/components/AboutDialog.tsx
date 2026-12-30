import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";

export interface AboutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AboutDialog({ open, onOpenChange }: AboutDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-border bg-popover/95 backdrop-blur-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">About</DialogTitle>
          <DialogDescription>Information about this demonstration project.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            InsightLab is a demonstration project created for educational purposes. Assessment
            results are illustrative only and should not be interpreted as professional
            psychological or behavioural advice.
          </p>

          <p>
            Favicon icon provided by{" "}
            <a
              href="https://icons8.com/icon/20183/light-on"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 transition-colors hover:text-accent-foreground"
            >
              Icons8
            </a>
            .
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
