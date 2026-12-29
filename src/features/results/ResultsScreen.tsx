import { useState } from "react";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import type { ResultsPayload } from "@/data/types.ts";
import { useMediaQuery } from "@/hooks/useMediaQuery.ts";
import { ResultsRadarChart } from "./ResultsRadarChart.tsx";
import { TopTraitsPanel } from "./TopTraitsPanel.tsx";

export interface ResultsScreenProps {
  results: ResultsPayload | null;
  onRestart: () => void;
}

const DESKTOP_QUERY = "(min-width: 992px)";

function ChartMeta() {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-left">
      <span className="font-mono text-xs tracking-[0.12em] text-brand-aqua/90 uppercase">
        Radar view
      </span>
      <span className="text-xs text-muted-foreground sm:text-sm">
        Higher values indicate stronger alignment
      </span>
    </div>
  );
}

export function ResultsScreen({ results, onRestart }: ResultsScreenProps) {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const [activeTab, setActiveTab] = useState("chart");

  const hasScores = Boolean(results && Object.keys(results.scores).length > 0);

  if (!hasScores || !results) {
    return (
      <section aria-labelledby="results-heading" className="mx-auto w-full max-w-5xl px-4 py-10">
        <Card className="insight-glass-card rounded-3xl border border-border p-2 text-left sm:p-4">
          <CardHeader className="gap-2">
            <p className="font-mono text-xs tracking-[0.12em] text-brand-aqua/90 uppercase">
              Results overview
            </p>
            <CardTitle
              id="results-heading"
              className="font-heading text-3xl font-bold sm:text-4xl"
            >
              Balanced
            </CardTitle>
            <CardDescription className="text-base text-muted-foreground">
              No quiz results are available to render.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button type="button" onClick={onRestart}>
              Restart
            </Button>
          </CardFooter>
        </Card>
      </section>
    );
  }

  const overall = results.overall || "Balanced";

  return (
    <section aria-labelledby="results-heading" className="mx-auto w-full max-w-5xl px-4 py-10">
      <Card className="insight-glass-card rounded-3xl border border-border p-2 text-left sm:p-4">
        <CardHeader className="grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs tracking-[0.12em] text-brand-aqua/90 uppercase">
              Results overview
            </p>
            <CardTitle
              id="results-heading"
              className="font-heading text-3xl leading-none font-bold sm:text-5xl"
            >
              {overall}
            </CardTitle>
            <CardDescription className="max-w-xl text-sm text-muted-foreground sm:text-base">
              A concise view of your strongest behavioural signals, ranked from most pronounced to
              least.
            </CardDescription>
          </div>

          <div className="flex flex-col gap-1.5 rounded-2xl border border-border bg-background/50 px-4 py-3 md:min-w-48">
            <span className="font-mono text-[0.7rem] tracking-[0.12em] text-brand-aqua/90 uppercase">
              Dominant pattern
            </span>
            <Badge
              variant="outline"
              className="w-fit rounded-full border-brand-aqua/30 bg-brand-aqua/10 px-3 py-1 font-heading text-sm font-semibold text-foreground"
            >
              {overall}
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          {isDesktop ? (
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 rounded-2xl border border-border/70 bg-background/35 p-4">
                <ChartMeta />
                <ResultsRadarChart scores={results.scores} />
              </div>
              <div className="col-span-5 rounded-2xl border border-border/70 bg-background/35 p-4">
                <TopTraitsPanel scores={results.scores} stacked />
              </div>
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full gap-4">
              <TabsList className="w-full">
                <TabsTrigger value="chart" className="flex-1">
                  Radar view
                </TabsTrigger>
                <TabsTrigger value="traits" className="flex-1">
                  Top traits
                </TabsTrigger>
              </TabsList>

              <TabsContent
                value="chart"
                className="rounded-2xl border border-border/70 bg-background/35 p-4"
              >
                <ChartMeta />
                {activeTab === "chart" ? <ResultsRadarChart scores={results.scores} /> : null}
              </TabsContent>

              <TabsContent
                value="traits"
                className="rounded-2xl border border-border/70 bg-background/35 p-4"
              >
                <TopTraitsPanel scores={results.scores} />
              </TabsContent>
            </Tabs>
          )}
        </CardContent>

        <CardFooter>
          <Button type="button" onClick={onRestart}>
            Restart
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
