import { getTraitAccent, rgbaString } from "@/lib/color-utils.ts";
import { formatTraitLabel } from "@/lib/string-utils.ts";
import type { TraitScores } from "@/data/types.ts";

export interface TopTraitsPanelProps {
  scores: TraitScores;
  stacked?: boolean;
  limit?: number;
}

const RANK_OPACITIES = [
  { border: 0.42, base: 0.18 },
  { border: 0.32, base: 0.14 },
  { border: 0.24, base: 0.1 },
] as const;

export function TopTraitsPanel({ scores, stacked = false, limit = 3 }: TopTraitsPanelProps) {
  const topTraits = Object.entries(scores)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
    .slice(0, limit);

  return (
    <div className="flex flex-col gap-3 text-left">
      <p className="font-mono text-xs tracking-[0.12em] text-brand-aqua/90 uppercase">Top traits</p>
      <div className={stacked ? "flex flex-col gap-3" : "grid grid-cols-1 gap-3 md:grid-cols-3"}>
        {topTraits.map(([trait, score], index) => {
          const accent = getTraitAccent(trait, index);
          const hex = `#${accent.toString(16).padStart(6, "0")}`;
          const opacity = RANK_OPACITIES[index] ?? RANK_OPACITIES[2];

          return (
            <article
              key={trait}
              style={{
                borderColor: rgbaString(accent, opacity.border),
                background: `linear-gradient(180deg, ${rgbaString(accent, opacity.base)}, rgba(15, 23, 42, 0.84))`,
                boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 0 0 1px ${rgbaString(accent, 0.08)}`,
              }}
              className="relative overflow-hidden rounded-2xl border py-3.5 pr-4 pl-5"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: hex }}
                className="absolute inset-y-0 left-0 w-1"
              />
              <span className="mb-2 inline-flex font-mono text-xs tracking-[0.12em] text-brand-aqua/85">
                0{index + 1}
              </span>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-base font-medium text-foreground">
                  {formatTraitLabel(trait)}
                </span>
                <strong
                  style={{ color: hex }}
                  className="font-heading text-xl font-bold tabular-nums"
                >
                  {score}
                </strong>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
