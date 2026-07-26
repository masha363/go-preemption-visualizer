import type { Step } from "../types/simulation";
import "./RuntimeState.css";

type RuntimeStateProps = {
    currentStep: Step;
};

function RuntimeState({ currentStep }: RuntimeStateProps) {
    const runtimeItems = [
        {
            code: "G",
            name: "Goroutine",
            value: currentStep.goroutineState,
        },
        {
            code: "M",
            name: "Machine",
            value: currentStep.machineState,
        },
        {
            code: "P",
            name: "Processor",
            value: currentStep.processorState,
        },
        {
            code: "Q",
            name: "Run queue",
            value: currentStep.queueState,
        },
    ];

    return (
        <section className="runtime-section">
            <div className="section-title">
                <div>
                    <span className="section-label">02</span>
                    <h2>Состояние runtime</h2>
                    <p>
                        Текущее состояние основных элементов модели
                        планировщика Go.
                    </p>
                </div>
            </div>

            <div className="runtime-cards">
                {runtimeItems.map((item) => (
                    <article
                        className="runtime-card"
                        key={item.code}
                    >
                        <div className="runtime-icon">
                            {item.code}
                        </div>

                        <span>{item.name}</span>

                        <p>{item.value}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default RuntimeState;