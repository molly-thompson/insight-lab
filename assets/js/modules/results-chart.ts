// Results: create amChart radar graph

import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import * as am5radar from "@amcharts/amcharts5/radar";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import { getTopScores } from "./results-data.ts";
import { chartPalette } from "./utils/color-utils.ts";
import type { ChartDataPoint, TraitScores } from "./types.ts";

export class ResultsChart {
  host: HTMLElement | null;
  root: am5.Root | null;
  chart: am5radar.RadarChart | null;
  xAxis: am5xy.CategoryAxis<am5radar.AxisRendererCircular> | null;
  series: am5radar.RadarLineSeries | null;
  hasAppeared: boolean;

  constructor(hostElement: HTMLElement | null) {
    this.host = hostElement;
    this.root = null;
    this.chart = null;
    this.xAxis = null;
    this.series = null;
    this.hasAppeared = false;
  }

  ensureChart(): void {
    if (!this.host) {
      throw new Error("Missing chart host element");
    }

    if (this.root) {
      return;
    }

    const root = am5.Root.new(this.host);
    this.root = root;
    root.numberFormatter = am5.NumberFormatter.new(root, {
      numberFormat: "#",
    });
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
        renderer: am5radar.AxisRendererCircular.new(root, {
          minGridDistance: 24,
        }),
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
        renderer: am5radar.AxisRendererRadial.new(root, {
          minGridDistance: 28,
        }),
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

    function addRange(
      yAxisRef: am5xy.ValueAxis<am5radar.AxisRendererRadial>,
      from: number,
      to: number,
      colour: number,
      opacity: number,
    ): void {
      const range = yAxisRef.makeDataItem({ value: from, endValue: to });
      yAxisRef.createAxisRange(range);
      range.get("axisFill")?.setAll({
        visible: true,
        fill: am5.color(colour),
        fillOpacity: opacity,
      });
    }

    addRange(yAxis, 0, 35, chartPalette.surface, 0.22);
    addRange(yAxis, 35, 70, chartPalette.surfaceSoft, 0.16);
    addRange(yAxis, 70, 100, chartPalette.ring, 0.12);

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
    const tooltipBackground = tooltip.get("background");
    if (tooltipBackground) {
      tooltipBackground.setAll({
        fill: am5.color(chartPalette.surface),
        fillOpacity: 0.98,
        stroke: am5.color(chartPalette.grid),
      });
    }
    if (tooltip.label) {
      tooltip.label.setAll({
        fill: am5.color(chartPalette.text),
        fontSize: 11,
        fontWeight: "500",
      });
    }

    this.xAxis = xAxis;
    this.series = series;
    this.chart = chart;
  }

  setHost(hostElement: HTMLElement | null): void {
    if (!hostElement) return;
    this.host = hostElement;
  }

  setScores(scores: TraitScores): am5radar.RadarChart | null {
    this.ensureChart();

    const chartData: ChartDataPoint[] = getTopScores(scores, 5);

    if (this.xAxis) {
      this.xAxis.data.setAll(chartData);
    }
    if (this.series) {
      this.series.data.setAll(chartData);
      if (!this.hasAppeared) {
        void this.series.appear(1000);
      }
    }

    if (this.chart && !this.hasAppeared) {
      void this.chart.appear(1000, 100);
      this.hasAppeared = true;
    }

    this.resize();
    return this.chart;
  }

  render(scores: TraitScores): am5radar.RadarChart | null {
    this.setScores(scores);
    return this.chart;
  }

  resize(): void {
    if (!this.root) return;
    this.root.resize();
  }

  dispose(): void {
    if (this.root) {
      try {
        this.root.dispose();
      } catch {
        // ignore dispose errors
      }
      this.root = null;
      this.chart = null;
      this.xAxis = null;
      this.series = null;
      this.hasAppeared = false;
    }
  }
}

export function createResultsChart(
  hostElement: HTMLElement | null,
  scores: TraitScores,
): ResultsChart {
  const c = new ResultsChart(hostElement);
  c.render(scores);
  return c;
}
