import { useState } from "react";
import { RiMenuLine } from "@remixicon/react";
import { Button } from "@/components/ui/button.tsx";
import { NavigationSheet } from "./NavigationSheet.tsx";

export interface AppHeaderProps {
  onResetHome: () => void;
  onStartAssessment: () => void;
  onOpenMethodology: () => void;
  onOpenAbout: () => void;
}

export function AppHeader({
  onResetHome,
  onStartAssessment,
  onOpenMethodology,
  onOpenAbout,
}: AppHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/60 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <Button
          variant="ghost"
          className="h-auto px-2 py-1 font-heading text-2xl font-bold tracking-tight text-foreground hover:bg-transparent hover:text-accent-foreground"
          onClick={onResetHome}
        >
          InsightLab
        </Button>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className="text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <RiMenuLine data-icon="inline-start" />
        </Button>
      </nav>

      <NavigationSheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        onStartAssessment={onStartAssessment}
        onOpenMethodology={onOpenMethodology}
        onOpenAbout={onOpenAbout}
      />
    </header>
  );
}
