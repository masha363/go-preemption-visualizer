export type ScenarioType =
    | "blocked"
    | "synchronous"
    | "asynchronous";

export type ActiveNode =
    | "G"
    | "M"
    | "P"
    | "Q";

export type Step = {
    title: string;
    description: string;

    goroutineState: string;
    machineState: string;
    processorState: string;
    queueState: string;

    activeNode: ActiveNode;
    event: string;
};

export type Scenario = {
    name: string;
    description: string;
    steps: Step[];
};