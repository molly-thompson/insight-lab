import { useState } from "react";
import { AboutDialog } from "@/components/AboutDialog.tsx";
import { AppFooter } from "@/components/AppFooter.tsx";
import { AppHeader } from "@/components/AppHeader.tsx";
import { BackgroundLayers } from "@/components/BackgroundLayers.tsx";
import { MethodologyDialog } from "@/components/MethodologyDialog.tsx";
import { QuizScreen } from "@/features/quiz/QuizScreen.tsx";
import { ResultsScreen } from "@/features/results/ResultsScreen.tsx";
import { WelcomeScreen } from "@/features/welcome/WelcomeScreen.tsx";
import { useQuiz } from "@/hooks/useQuiz.ts";

export function App() {
  const {
    screen,
    currentQuestion,
    currentIndex,
    totalQuestions,
    progressPercent,
    results,
    startAssessment,
    answerQuestion,
    resetToWelcome,
  } = useQuiz();

  const [methodologyOpen, setMethodologyOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col">
      <BackgroundLayers />

      <AppHeader
        onResetHome={resetToWelcome}
        onStartAssessment={startAssessment}
        onOpenMethodology={() => setMethodologyOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
      />

      <main className="flex flex-1 flex-col items-center justify-center">
        {screen === "welcome" ? <WelcomeScreen onStart={startAssessment} /> : null}

        {screen === "quiz" ? (
          <QuizScreen
            question={currentQuestion}
            currentIndex={currentIndex}
            totalQuestions={totalQuestions}
            progressPercent={progressPercent}
            onSelect={answerQuestion}
          />
        ) : null}

        {screen === "results" ? (
          <ResultsScreen results={results} onRestart={startAssessment} />
        ) : null}
      </main>

      <AppFooter />

      <MethodologyDialog open={methodologyOpen} onOpenChange={setMethodologyOpen} />
      <AboutDialog open={aboutOpen} onOpenChange={setAboutOpen} />
    </div>
  );
}
