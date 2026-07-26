import type { ScenarioType } from "../types/simulation";
import "./ScenarioSelector.css";

type ScenarioSelectorProps = {
    activeScenario: ScenarioType;
    onScenarioChange: (scenario: ScenarioType) => void;
};

function ScenarioSelector({
                              activeScenario,
                              onScenarioChange,
                          }: ScenarioSelectorProps) {
    return (
        <section className="scenario-selector">
            <div className="section-heading">
                <div>
                    <span className="section-number">01</span>
                    <h2>Выбор сценария</h2>
                </div>

                <p>
                    Выберите способ, чтобы посмотреть его работу
                    по шагам.
                </p>
            </div>

            <div className="scenario-tabs">
                <button
                    type="button"
                    className={
                        activeScenario === "blocked"
                            ? "scenario-tab active"
                            : "scenario-tab"
                    }
                    onClick={() =>
                        onScenarioChange("blocked")
                    }
                >
                    <span>01</span>
                    Блокировка
                </button>

                <button
                    type="button"
                    className={
                        activeScenario === "synchronous"
                            ? "scenario-tab active"
                            : "scenario-tab"
                    }
                    onClick={() =>
                        onScenarioChange("synchronous")
                    }
                >
                    <span>02</span>
                    Безопасная точка
                </button>

                <button
                    type="button"
                    className={
                        activeScenario === "asynchronous"
                            ? "scenario-tab active"
                            : "scenario-tab"
                    }
                    onClick={() =>
                        onScenarioChange("asynchronous")
                    }
                >
                    <span>03</span>
                    Сигнал
                </button>
            </div>
        </section>
    );
}

export default ScenarioSelector;