import type { Step } from "../types/simulation";
import "./EventLog.css";

type EventLogProps = {
    steps: Step[];
    currentStep: number;
};

function EventLog({
                      steps,
                      currentStep,
                  }: EventLogProps) {
    const visibleEvents = steps.slice(0, currentStep + 1);

    return (
        <section className="event-log">
            <div className="section-heading">
                <div>
                    <span className="section-number">05</span>
                    <h2>Журнал событий</h2>
                </div>

                <p>
                    События появляются по мере прохождения
                    симуляции.
                </p>
            </div>

            <div className="event-log-list">
                {visibleEvents.map((step, index) => (
                    <article
                        className={
                            index === currentStep
                                ? "event-log-item active"
                                : "event-log-item"
                        }
                        key={`${step.title}-${index}`}
                    >
                        <span className="event-log-number">
                            {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="event-log-content">
                            <strong>{step.title}</strong>
                            <p>{step.event}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default EventLog;