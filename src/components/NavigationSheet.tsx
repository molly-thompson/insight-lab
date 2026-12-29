import { Button } from "@/components/ui/button.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet.tsx";

export interface NavigationSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStartAssessment: () => void;
  onOpenMethodology: () => void;
  onOpenAbout: () => void;
}

export function NavigationSheet({
  open,
  onOpenChange,
  onStartAssessment,
  onOpenMethodology,
  onOpenAbout,
}: NavigationSheetProps) {
  const handleStart = () => {
    onOpenChange(false);
    onStartAssessment();
  };

  const handleOpenMethodology = () => {
    onOpenChange(false);
    onOpenMethodology();
  };

  const handleOpenAbout = () => {
    onOpenChange(false);
    onOpenAbout();
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-80 border-border bg-popover/90 px-6 py-8 backdrop-blur-2xl"
      >
        <SheetHeader className="px-0 pb-2 text-left">
          <SheetTitle className="font-heading text-3xl font-bold tracking-tight">
            InsightLab
          </SheetTitle>
        </SheetHeader>

        <Separator />

        <nav aria-label="Secondary navigation" className="mt-6 flex flex-col gap-6">
          <div className="flex flex-col items-start gap-2">
            <Button
              variant="ghost"
              className="h-auto justify-start px-0 font-heading text-2xl font-normal text-foreground hover:bg-transparent hover:text-accent-foreground"
              onClick={handleStart}
            >
              Assessments
            </Button>
            <Button
              variant="ghost"
              className="h-auto justify-start pl-4 font-sans text-lg font-light tracking-wide text-muted-foreground hover:bg-transparent hover:text-accent-foreground"
              onClick={handleStart}
            >
              Behavioural Analysis
            </Button>
          </div>

          <Button
            variant="ghost"
            className="h-auto justify-start px-0 font-heading text-2xl font-normal text-foreground hover:bg-transparent hover:text-accent-foreground"
            onClick={handleOpenMethodology}
          >
            Methodology
          </Button>

          <Button
            variant="ghost"
            className="h-auto justify-start px-0 font-heading text-2xl font-normal text-foreground hover:bg-transparent hover:text-accent-foreground"
            onClick={handleOpenAbout}
          >
            About InsightLab
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
