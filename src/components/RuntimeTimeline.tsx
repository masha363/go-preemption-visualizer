import type { Step } from "../types/simulation";
import "./RuntimeTimeline.css";

type RuntimeTimelineProps = {
    steps: Step[];
    currentStep: number;
    isPlaying: boolean;
    onPrevious: () => void;
    onNext: () => void;
    onTogglePlay: () => void;
    onReset: () => void;
    onStepSelect: (stepIndex: number) => void;
};

function RuntimeTimeline({
                             steps,
                             currentStep,
                             isPlaying,
                             onPrevious,
                             onNext,
                             onTogglePlay,
                             onReset,
                             onStepSelect,
                         }: RuntimeTimelineProps) {
    const activeStep = steps[currentStep];
    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === steps.length - 1;

    return (
        <section className="timeline-section">
            <div className="section-title">
                <div>
                    <span className="section-label">04</span>
                    <h2>Ход выполнения</h2>

                    <p>
                        Переключайтесь между шагами вручную или
                        запустите автоматическое воспроизведение.
                    </p>
                </div>
            </div>

            <div className="timeline">
                {steps.map((step, index) => {
                    const isCurrent = index === currentStep;
                    const isCompleted = index < currentStep;

                    const classNames = [
                        "timeline-step",
                        isCurrent ? "current" : "",
                        isCompleted ? "completed" : "",
                    ]
                        .filter(Boolean)
                        .join(" ");

                    return (
                        <button
                            type="button"
                            className={classNames}
                            key={`${step.title}-${index}`}
                            onClick={() => onStepSelect(index)}
                        >
                            <span className="timeline-step-number">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="timeline-step-title">
                                {step.title}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="explanation-panel">
                <div className="explanation-top">
                    <div>
                        <span className="explanation-label">
                            Текущий шаг
                        </span>

                        <h3>{activeStep.title}</h3>
                    </div>

                    <span className="current-step-number">
                        {String(currentStep + 1).padStart(2, "0")}
                    </span>
                </div>

                <p className="explanation-description">
                    {activeStep.description}
                </p>

                <div className="controls">
                    <button
                        type="button"
                        className="control-button"
                        onClick={onPrevious}
                        disabled={isFirstStep}
                    >
                        ← Назад
                    </button>

                    <button
                        type="button"
                        className="control-button play-button"
                        onClick={onTogglePlay}
                    >
                        {isPlaying
                            ? "Пауза"
                            : isLastStep
                                ? "Повторить"
                                : "Запустить"}
                    </button>

                    <button
                        type="button"
                        className="control-button"
                        onClick={onNext}
                        disabled={isLastStep}
                    >
                        Вперёд →
                    </button>

                    <button
                        type="button"
                        className="reset-button"
                        onClick={onReset}
                    >
                        Сбросить
                    </button>
                </div>
            </div>
        </section>
    );
}

export default RuntimeTimeline;