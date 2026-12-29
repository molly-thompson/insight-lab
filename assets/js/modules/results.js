import { processResultsData } from "./results-data.js";
import { ResultsRenderer } from "./results-renderer.js";
import { createResultsChart } from "./results-chart.js";
import { toggleScreens } from "./utils/dom-utils.js";

const DESKTOP_BREAKPOINT_QUERY = "(min-width: 992px)";

export class ChartMountManager {
  constructor() {
    this.chartHost = null;
    this.chartInstance = null;
    this.mediaQueryList = null;
    this.onViewportChange = null;
    this.onMobileChartShown = null;
    this.activeLayout = null;
  }

  ensureChartHost() {
    if (this.chartHost) return this.chartHost;

    const host = document.createElement("div");
    host.id = "resultsChartHost";
    host.className = "results-chart";
    this.chartHost = host;
    return host;
  }

  detachLayoutListeners() {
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

  getActiveChartSlot(layout) {
    const useDesktop =
      this.mediaQueryList?.matches === true ||
      window.matchMedia(DESKTOP_BREAKPOINT_QUERY).matches;
    return useDesktop ? layout.chartDesktopSlot : layout.chartMobileSlot;
  }

  mountChartHost(layout) {
    const activeSlot = this.getActiveChartSlot(layout);
    const host = this.ensureChartHost();
    if (!activeSlot) return;
    if (host.parentElement !== activeSlot) {
      activeSlot.appendChild(host);
    }
  }

  bindLayoutListeners(layout) {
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
      layout.mobileChartTabTrigger.addEventListener(
        "shown.bs.tab",
        this.onMobileChartShown,
      );
    }
  }

  mount(layout, scores) {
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

  unmount() {
    this.detachLayoutListeners();
    if (this.chartHost?.parentElement) {
      this.chartHost.remove();
    }
  }
}

const chartMountManager = new ChartMountManager();

export function presentResults(resultsInput = {}) {
  const quizScreen = document.getElementById("quiz-screen");
  const quizProgressContainer = document.getElementById(
    "quiz-progress-container",
  );
  const resultsSection = document.getElementById("results");

  toggleScreens({
    hide: [quizScreen, quizProgressContainer],
    show: [resultsSection],
  });

  const resultsPayload = processResultsData(
    Array.isArray(resultsInput.questions) ? resultsInput.questions : [],
    Array.isArray(resultsInput.answers) ? resultsInput.answers : [],
  );

  const renderer = new ResultsRenderer(
    document.getElementById("resultsContainer"),
  );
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
