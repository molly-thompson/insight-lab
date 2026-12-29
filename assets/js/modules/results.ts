import { processResultsData } from "./results-data.ts";
import { ResultsRenderer } from "./results-renderer.ts";
import { createResultsChart, type ResultsChart } from "./results-chart.ts";
import { toggleScreens } from "./utils/dom-utils.ts";
import type { ResultsInput, ResultsLayout, ResultsPayload, TraitScores } from "./types.ts";

const DESKTOP_BREAKPOINT_QUERY = "(min-width: 992px)";

export class ChartMountManager {
  chartHost: HTMLDivElement | null = null;
  chartInstance: ResultsChart | null = null;
  mediaQueryList: MediaQueryList | null = null;
  onViewportChange: (() => void) | null = null;
  onMobileChartShown: (() => void) | null = null;
  activeLayout: ResultsLayout | null = null;

  constructor() {}

  ensureChartHost(): HTMLDivElement {
    if (this.chartHost) return this.chartHost;

    const host = document.createElement("div");
    host.id = "resultsChartHost";
    host.className = "results-chart";
    this.chartHost = host;
    return host;
  }

  detachLayoutListeners(): void {
    if (this.mediaQueryList && this.onViewportChange) {
      if (typeof this.mediaQueryList.removeEventListener === "function") {
        this.mediaQueryList.removeEventListener("change", this.onViewportChange);
      } else if (typeof this.mediaQueryList.removeListener === "function") {
        this.mediaQueryList.removeListener(this.onViewportChange);
      }
    }

    if (this.activeLayout?.mobileChartTabTrigger && this.onMobileChartShown) {
      this.activeLayout.mobileChartTabTrigger.removeEventListener(
        "shown.bs.tab",
        this.onMobileChartShown,
      );
    }

    this.mediaQueryList = null;
    this.onViewportChange = null;
    this.onMobileChartShown = null;
  }

  getActiveChartSlot(layout: ResultsLayout): HTMLElement | null {
    const useDesktop =
      this.mediaQueryList?.matches === true || window.matchMedia(DESKTOP_BREAKPOINT_QUERY).matches;
    return useDesktop ? layout.chartDesktopSlot : layout.chartMobileSlot;
  }

  mountChartHost(layout: ResultsLayout): void {
    const activeSlot = this.getActiveChartSlot(layout);
    const host = this.ensureChartHost();
    if (!activeSlot) return;
    if (host.parentElement !== activeSlot) {
      activeSlot.appendChild(host);
    }
  }

  bindLayoutListeners(layout: ResultsLayout): void {
    this.detachLayoutListeners();
    this.activeLayout = layout;
    this.mediaQueryList = window.matchMedia(DESKTOP_BREAKPOINT_QUERY);

    this.onViewportChange = () => {
      this.mountChartHost(layout);
      if (this.chartInstance) this.chartInstance.resize();
    };

    if (typeof this.mediaQueryList.addEventListener === "function") {
      this.mediaQueryList.addEventListener("change", this.onViewportChange);
    } else if (typeof this.mediaQueryList.addListener === "function") {
      this.mediaQueryList.addListener(this.onViewportChange);
    }

    this.onMobileChartShown = () => {
      this.mountChartHost(layout);
      if (this.chartInstance) this.chartInstance.resize();
    };

    if (layout.mobileChartTabTrigger) {
      layout.mobileChartTabTrigger.addEventListener("shown.bs.tab", this.onMobileChartShown);
    }
  }

  mount(layout: ResultsLayout, scores: TraitScores): void {
    this.detachLayoutListeners();
    if (!layout.chartDesktopSlot && !layout.chartMobileSlot) {
      this.unmount();
      return;
    }

    const chartHost = this.ensureChartHost();
    this.mountChartHost(layout);

    if (!this.chartInstance) {
      this.chartInstance = createResultsChart(chartHost, scores);
    } else {
      this.chartInstance.setHost(chartHost);
      this.chartInstance.setScores(scores);
    }

    this.bindLayoutListeners(layout);
    this.chartInstance.resize();
  }

  unmount(): void {
    this.detachLayoutListeners();
    if (this.chartHost?.parentElement) {
      this.chartHost.remove();
    }
  }
}

const chartMountManager = new ChartMountManager();

export interface PresentResultsOutput {
  container: HTMLElement;
  resultsPayload: ResultsPayload;
}

export function presentResults(resultsInput: ResultsInput = {}): PresentResultsOutput {
  const quizScreen = document.getElementById("quiz-screen");
  const quizProgressContainer = document.getElementById("quiz-progress-container");
  const resultsSection = document.getElementById("results");

  toggleScreens({
    hide: [quizScreen, quizProgressContainer],
    show: [resultsSection],
  });

  const resultsPayload = processResultsData(
    Array.isArray(resultsInput.questions) ? resultsInput.questions : [],
    Array.isArray(resultsInput.answers) ? resultsInput.answers : [],
  );

  const renderer = new ResultsRenderer(document.getElementById("resultsContainer"));
  const layout = renderer.render(resultsPayload);

  chartMountManager.mount(layout, resultsPayload.scores);

  if (layout.restartButton) {
    layout.restartButton.onclick = null;
    layout.restartButton.addEventListener(
      "click",
      () => document.dispatchEvent(new CustomEvent("quiz:restart")),
      { once: true },
    );
  }

  return { container: layout.container, resultsPayload };
}
