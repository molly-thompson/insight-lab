import { useEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import * as am5radar from "@amcharts/amcharts5/radar";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import { getTopScores } from "@/lib/results-data.ts";
import { chartPalette } from "@/lib/color-utils.ts";
import type { ChartDataPoint, TraitScores } from "@/data/types.ts";

export interface ResultsRadarChartProps {
  scores: TraitScores;
}

export function ResultsRadarChart({ scores }: ResultsRadarChartProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<am5.Root | null>(null);
  const xAxisRef = useRef<am5xy.CategoryAxis<am5radar.AxisRendererCircular> | null>(null);
  const seriesRef = useRef<am5radar.RadarLineSeries | null>(null);
  const chartRef = useRef<am5radar.RadarChart | null>(null);
  const hasAppearedRef = useRef(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const root = am5.Root.new(host);
    rootRef.current = root;
    root.numberFormatter = am5.NumberFormatter.new(root, { numberFormat: "#" });
    root.setThemes([am5themes_Animated.new(root)]);

    const chart = root.container.children.push(
      am5radar.RadarChart.new(root, {
        startAngle: -95,
        endAngle: 265,
        innerRadius: am5.percent(6),
        panX: false,
        panY: false,
        wheelX: "none",
        wheelY: "none",
      }),
    );
    chart.setAll({
      paddingTop: 12,
      paddingBottom: 8,
      paddingLeft: 10,
      paddingRight: 10,
    });

    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "category",
        renderer: am5radar.AxisRendererCircular.new(root, { minGridDistance: 24 }),
      }),
    ) as am5xy.CategoryAxis<am5radar.AxisRendererCircular>;
    xAxis.get("renderer").labels.template.setAll({
      fontSize: 11,
      fontWeight: "600",
      fill: am5.color(chartPalette.text),
      oversizedBehavior: "truncate",
      maxWidth: 120,
    });
    xAxis.get("renderer").grid.template.setAll({
      stroke: am5.color(chartPalette.grid),
      strokeOpacity: 0.14,
    });
    xAxis.get("renderer").ticks.template.setAll({
      stroke: am5.color(chartPalette.grid),
      strokeOpacity: 0.16,
      length: 4,
    });

    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        min: 0,
        max: 100,
        strictMinMax: true,
        renderer: am5radar.AxisRendererRadial.new(root, { minGridDistance: 28 }),
      }),
    ) as am5xy.ValueAxis<am5radar.AxisRendererRadial>;
    yAxis.get("renderer").labels.template.setAll({
      fontSize: 10,
      fill: am5.color(chartPalette.muted),
    });
    yAxis.get("renderer").grid.template.setAll({
      stroke: am5.color(chartPalette.grid),
      strokeOpacity: 0.12,
    });
    yAxis.get("renderer").ticks.template.setAll({
      stroke: am5.color(chartPalette.grid),
      strokeOpacity: 0.14,
      length: 4,
    });

    const series = chart.series.push(
      am5radar.RadarLineSeries.new(root, {
        name: "Assessment",
        xAxis,
        yAxis,
        categoryXField: "category",
        valueYField: "value",
      }),
    );
    series.strokes.template.setAll({
      strokeWidth: 3,
      stroke: am5.color(chartPalette.line),
    });
    series.set("connect", true);

    const addRange = (from: number, to: number, colour: number, opacity: number) => {
      const range = yAxis.makeDataItem({ value: from, endValue: to });
      yAxis.createAxisRange(range);
      range.get("axisFill")?.setAll({
        visible: true,
        fill: am5.color(colour),
        fillOpacity: opacity,
      });
    };

    addRange(0, 35, chartPalette.surface, 0.22);
    addRange(35, 70, chartPalette.surfaceSoft, 0.16);
    addRange(70, 100, chartPalette.ring, 0.12);

    series.fills.template.setAll({
      visible: true,
      fillOpacity: 0.2,
      fill: am5.color(chartPalette.fill),
    });

    series.bullets.push(() =>
      am5.Bullet.new(root, {
        sprite: am5.Circle.new(root, {
          radius: 5.5,
          fill: am5.color(0xf8fafc),
          stroke: am5.color(chartPalette.surface),
          strokeWidth: 2,
        }),
      }),
    );

    const tooltip = am5.Tooltip.new(root, {
      getFillFromSprite: false,
      getStrokeFromSprite: false,
      labelText: "{category}: {valueY}",
    });
    series.set("tooltip", tooltip);
    tooltip.get("background")?.setAll({
      fill: am5.color(chartPalette.surface),
      fillOpacity: 0.98,
      stroke: am5.color(chartPalette.grid),
    });
    if (tooltip.label) {
      tooltip.label.setAll({
        fill: am5.color(chartPalette.text),
        fontSize: 11,
        fontWeight: "500",
      });
    }

    xAxisRef.current = xAxis;
    seriesRef.current = series;
    chartRef.current = chart;
    hasAppearedRef.current = false;

    const handleResize = () => {
      root.resize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      xAxisRef.current = null;
      seriesRef.current = null;
      chartRef.current = null;
      rootRef.current = null;
      hasAppearedRef.current = false;
      try {
        root.dispose();
      } catch {
        // ignore dispose errors on teardown
      }
    };
  }, []);

  useEffect(() => {
    const xAxis = xAxisRef.current;
    const series = seriesRef.current;
    const chart = chartRef.current;
    const root = rootRef.current;
    if (!xAxis || !series || !chart || !root) return;

    const chartData: ChartDataPoint[] = getTopScores(scores, 5);
    xAxis.data.setAll(chartData);
    series.data.setAll(chartData);

    if (!hasAppearedRef.current) {
      void series.appear(1000);
      void chart.appear(1000, 100);
      hasAppearedRef.current = true;
    }

    root.resize();
  }, [scores]);

  return (
    <div
      ref={hostRef}
      data-testid="results-radar-chart"
      className="min-h-[24rem] w-full overflow-hidden rounded-2xl lg:min-h-[28rem]"
    />
  );
}
