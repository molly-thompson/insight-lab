import { beforeEach, describe, expect, test, vi } from "vite-plus/test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("@/features/results/ResultsRadarChart.tsx", () => ({
  ResultsRadarChart: ({ scores }: { scores: Record<string, number> }) => (
    <div data-testid="mock-radar-chart">{Object.keys(scores).join(",")}</div>
  ),
}));

vi.mock("@/data/questions.ts", () => ({
  questions: [
    {
      id: 1,
      title: "Question 1",
      text: "How do you approach a new project?",
      options: [
        {
          ansId: "1A",
          text: "Create a detailed plan",
          vals: { planner: 5, logical: 3, empathic: 1, impulsive: 0, sociable: 1 },
        },
        {
          ansId: "1B",
          text: "Jump straight in",
          vals: { planner: 0, logical: 1, empathic: 1, impulsive: 5, sociable: 2 },
        },
      ],
    },
    {
      id: 2,
      title: "Question 2",
      text: "How do you decide under pressure?",
      options: [
        {
          ansId: "2A",
          text: "Check the checklist",
          vals: { planner: 4, logical: 2, empathic: 1, impulsive: 0, sociable: 1 },
        },
        {
          ansId: "2B",
          text: "Ask everyone how they feel",
          vals: { planner: 1, logical: 1, empathic: 5, impulsive: 0, sociable: 3 },
        },
      ],
    },
  ],
}));

import { App } from "@/App.tsx";
import { ResultsScreen } from "@/features/results/ResultsScreen.tsx";

function setDesktopMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: query.includes("992px") ? matches : false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

describe("InsightLab user flows", () => {
  beforeEach(() => {
    setDesktopMatchMedia(true);
  });

  test("completes Welcome -> Quiz -> Results -> Restart flow", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /decode what drives your people/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("30 questions")).toBeInTheDocument();
    expect(screen.getByText("7-10 minutes")).toBeInTheDocument();
    expect(screen.getByText("Instant results")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /start assessment/i }));

    expect(screen.getByRole("heading", { name: /personality assessment/i })).toBeInTheDocument();
    expect(screen.getByText("Question 1 of 2")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /create a detailed plan/i }));

    expect(screen.getByText("Question 2 of 2")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /check the checklist/i }));

    expect(screen.getByRole("heading", { name: /planner/i })).toBeInTheDocument();
    expect(screen.getByTestId("mock-radar-chart")).toBeInTheDocument();
    expect(screen.getByText("Top traits")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /restart/i }));

    expect(screen.getByText("Question 1 of 2")).toBeInTheDocument();
  });

  test("supports keyboard selection with Enter and Space", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /start assessment/i }));

    const firstOption = screen.getByRole("button", {
      name: /create a detailed plan/i,
    });
    firstOption.focus();
    await user.keyboard("{Enter}");

    expect(screen.getByText("Question 2 of 2")).toBeInTheDocument();

    const secondOption = screen.getByRole("button", {
      name: /check the checklist/i,
    });
    secondOption.focus();
    await user.keyboard(" ");

    expect(screen.getByRole("heading", { name: /planner/i })).toBeInTheDocument();
  });

  test("resets to welcome screen when clicking the InsightLab header logo mid-quiz", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /start assessment/i }));
    await user.click(screen.getByRole("button", { name: /create a detailed plan/i }));
    expect(screen.getByText("Question 2 of 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^insightlab$/i }));

    expect(
      screen.getByRole("heading", { name: /decode what drives your people/i }),
    ).toBeInTheDocument();
  });

  test("opens navigation sheet, dialogs with fixed Methodology text, and starts from drawer", async () => {
    const user = userEvent.setup();
    render(<App />);

    // Methodology dialog
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    await user.click(screen.getByRole("button", { name: /^methodology$/i }));

    const methodologyDialog = screen.getByRole("dialog", { name: /methodology/i });
    expect(within(methodologyDialog).getByText("Empathy")).toBeInTheDocument();
    expect(within(methodologyDialog).queryByText(/empathy\/li>/i)).not.toBeInTheDocument();

    await user.keyboard("{Escape}");

    // About dialog
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    await user.click(screen.getByRole("button", { name: /about insightlab/i }));

    const aboutDialog = screen.getByRole("dialog", { name: /about/i });
    expect(within(aboutDialog).getByText(/created for educational purposes/i)).toBeInTheDocument();
    expect(within(aboutDialog).getByRole("link", { name: /icons8/i })).toBeInTheDocument();

    await user.keyboard("{Escape}");

    // Start via drawer Assessments -> Behavioural Analysis
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    await user.click(screen.getByRole("button", { name: /behavioural analysis/i }));

    expect(screen.getByRole("heading", { name: /personality assessment/i })).toBeInTheDocument();
  });

  test("renders Balanced empty state when results are missing", async () => {
    const user = userEvent.setup();
    const onRestart = vi.fn();

    render(<ResultsScreen results={null} onRestart={onRestart} />);

    expect(screen.getByRole("heading", { name: /balanced/i })).toBeInTheDocument();
    expect(screen.getByText(/no quiz results are available to render/i)).toBeInTheDocument();
    expect(screen.queryByTestId("mock-radar-chart")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /restart/i }));
    expect(onRestart).toHaveBeenCalledTimes(1);
  });

  test("switches between Radar view and Top traits tabs on mobile viewports", async () => {
    setDesktopMatchMedia(false);
    const user = userEvent.setup();

    render(
      <ResultsScreen
        results={{
          overall: "planner",
          winners: ["planner"],
          scores: { planner: 9, logical: 5, empathic: 2 },
          answers: [],
        }}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByTestId("mock-radar-chart")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /top traits/i }));

    expect(screen.queryByTestId("mock-radar-chart")).not.toBeInTheDocument();
    expect(screen.getByText("Planner")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /radar view/i }));

    expect(screen.getByTestId("mock-radar-chart")).toBeInTheDocument();
  });
});
