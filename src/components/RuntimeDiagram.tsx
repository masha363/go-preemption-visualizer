import type { ActiveNode } from "../types/simulation";
import "./RuntimeDiagram.css";

type RuntimeDiagramProps = {
    activeNode: ActiveNode;
};

function RuntimeDiagram({
                            activeNode,
                        }: RuntimeDiagramProps) {
    const isActive = (node: ActiveNode) =>
        activeNode === node;

    return (
        <section className="runtime-diagram">
            <div className="section-heading">
                <div>
                    <span className="section-number">03</span>
                    <h2>Схема выполнения</h2>
                </div>

                <p>
                    Активный элемент подсвечивается в соответствии
                    с текущим шагом симуляции.
                </p>
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "40px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "18px",
                    }}
                >
                    <div
                        style={{
                            width: 90,
                            height: 90,
                            borderRadius: 18,
                            background: isActive("G")
                                ? "#2563eb"
                                : "#e5e7eb",
                            color: isActive("G")
                                ? "#fff"
                                : "#111827",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            fontSize: 22,
                            transition: ".3s",
                        }}
                    >
                        G1
                    </div>

                    <div
                        style={{
                            fontSize: 28,
                            color: "#64748b",
                        }}
                    >
                        ↓
                    </div>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "26px",
                        }}
                    >
                        <div
                            style={{
                                width: 90,
                                height: 90,
                                borderRadius: 18,
                                background: isActive("Q")
                                    ? "#2563eb"
                                    : "#e5e7eb",
                                color: isActive("Q")
                                    ? "#fff"
                                    : "#111827",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 700,
                            }}
                        >
                            Queue
                        </div>

                        <span
                            style={{
                                fontSize: 28,
                                color: "#64748b",
                            }}
                        >
                            →
                        </span>

                        <div
                            style={{
                                width: 90,
                                height: 90,
                                borderRadius: 18,
                                background: isActive("P")
                                    ? "#2563eb"
                                    : "#e5e7eb",
                                color: isActive("P")
                                    ? "#fff"
                                    : "#111827",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 700,
                            }}
                        >
                            P0
                        </div>

                        <span
                            style={{
                                fontSize: 28,
                                color: "#64748b",
                            }}
                        >
                            →
                        </span>

                        <div
                            style={{
                                width: 90,
                                height: 90,
                                borderRadius: 18,
                                background: isActive("M")
                                    ? "#2563eb"
                                    : "#e5e7eb",
                                color: isActive("M")
                                    ? "#fff"
                                    : "#111827",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 700,
                            }}
                        >
                            M0
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default RuntimeDiagram;