import { useEffect, useState } from "react";
import "./App.css";

import ComparisonTable from "./components/ComparisonTable";
import EventLog from "./components/EventLog";
import RuntimeDiagram from "./components/RuntimeDiagram";
import RuntimeState from "./components/RuntimeState";
import RuntimeTimeline from "./components/RuntimeTimeline";
import ScenarioSelector from "./components/ScenarioSelector";

import { scenarios } from "./data/scenarios";
import type { ScenarioType } from "./types/simulation";

function App() {
    const [scenarioType, setScenarioType] =
        useState<ScenarioType>("asynchronous");

    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const scenario = scenarios[scenarioType];
    const step = scenario.steps[currentStep];

    function changeScenario(type: ScenarioType) {
        setScenarioType(type);
        setCurrentStep(0);
        setIsPlaying(false);
    }

    function nextStep() {
        setCurrentStep((previousStep) => {
            const lastStepIndex = scenario.steps.length - 1;

            if (previousStep >= lastStepIndex) {
                setIsPlaying(false);
                return previousStep;
            }

            return previousStep + 1;
        });
    }

    function previousStep() {
        setIsPlaying(false);

        setCurrentStep((previousStep) =>
            Math.max(previousStep - 1, 0),
        );
    }

    function togglePlay() {
        const lastStepIndex = scenario.steps.length - 1;

        if (currentStep === lastStepIndex) {
            setCurrentStep(0);
            setIsPlaying(true);
            return;
        }

        setIsPlaying((previousValue) => !previousValue);
    }

    function resetSimulation() {
        setIsPlaying(false);
        setCurrentStep(0);
    }

    function selectStep(stepIndex: number) {
        setCurrentStep(stepIndex);
        setIsPlaying(false);
    }

    useEffect(() => {
        if (!isPlaying) {
            return;
        }

        const timer = window.setInterval(() => {
            setCurrentStep((previousStep) => {
                const lastStepIndex =
                    scenario.steps.length - 1;

                if (previousStep >= lastStepIndex) {
                    setIsPlaying(false);
                    return previousStep;
                }

                return previousStep + 1;
            });
        }, 1800);

        return () => {
            window.clearInterval(timer);
        };
    }, [isPlaying, scenario.steps.length]);

    return (
        <div className="app">
            <header className="hero">
                <div className="hero-content">
                    <span className="hero-badge">
                        Go Runtime Visualizer
                    </span>

                    <h1>
                        Как Go прерывает долго работающую
                        goroutine
                    </h1>

                    <p>
                        Интерактивная схема работы планировщика
                        Go: блокировка, безопасная точка и
                        асинхронное прерывание.
                    </p>
                </div>
            </header>

            <main className="main-content">
                <ScenarioSelector
                    activeScenario={scenarioType}
                    onScenarioChange={changeScenario}
                />

                <section className="scenario-overview">
                    <div>
                        <span className="small-label">
                            Текущий сценарий
                        </span>

                        <h2>{scenario.name}</h2>

                        <p>{scenario.description}</p>
                    </div>

                    <div className="step-counter">
                        <strong>
                            {String(currentStep + 1).padStart(
                                2,
                                "0",
                            )}
                        </strong>

                        <span>
                            /{" "}
                            {String(
                                scenario.steps.length,
                            ).padStart(2, "0")}
                        </span>
                    </div>
                </section>

                <RuntimeState currentStep={step} />

                <RuntimeDiagram
                    activeNode={step.activeNode}
                />

                <RuntimeTimeline
                    steps={scenario.steps}
                    currentStep={currentStep}
                    isPlaying={isPlaying}
                    onPrevious={previousStep}
                    onNext={nextStep}
                    onTogglePlay={togglePlay}
                    onReset={resetSimulation}
                    onStepSelect={selectStep}
                />

                <EventLog
                    steps={scenario.steps}
                    currentStep={currentStep}
                />

                <ComparisonTable />
            </main>

            <footer className="footer">
                <span>
                    Go Runtime Preemption Visualizer
                </span>

                <span>React + TypeScript</span>
            </footer>
        </div>
    );
}

export default App;