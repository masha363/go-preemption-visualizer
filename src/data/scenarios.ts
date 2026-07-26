import type {
    Scenario,
    ScenarioType,
} from "../types/simulation";

export const scenarios: Record<ScenarioType, Scenario> = {
    blocked: {
        name: "Блокирующая операция",
        description:
            "Goroutine перестаёт выполняться, когда встречает операцию, завершения которой необходимо дождаться.",

        steps: [
            {
                title: "G1 выполняется",
                description:
                    "Goroutine G1 выполняется на системном потоке M0 и использует логический процессор P0.",
                goroutineState: "Running",
                machineState: "Выполняет G1",
                processorState: "Занят G1",
                queueState: "G2 ожидает",
                activeNode: "G",
                event: "G1 начала выполнение на M0.",
            },
            {
                title: "G1 встречает блокировку",
                description:
                    "G1 начинает ждать завершения операции ввода-вывода и не может продолжить выполнение.",
                goroutineState: "Waiting",
                machineState: "Освобождает G1",
                processorState: "Освобождается",
                queueState: "G2 готова",
                activeNode: "Q",
                event: "G1 перешла в состояние ожидания.",
            },
            {
                title: "Планировщик выбирает G2",
                description:
                    "Планировщик берёт следующую готовую goroutine из очереди выполнения.",
                goroutineState: "Waiting",
                machineState: "Переключение",
                processorState: "Выбирает G2",
                queueState: "G2 выходит",
                activeNode: "P",
                event: "Планировщик выбрал G2.",
            },
            {
                title: "G2 начинает работу",
                description:
                    "Пока G1 ожидает завершения операции, процессор используется для выполнения G2.",
                goroutineState: "Waiting",
                machineState: "Выполняет G2",
                processorState: "Занят G2",
                queueState: "Очередь пуста",
                activeNode: "M",
                event: "G2 получила процессор.",
            },
        ],
    },

    synchronous: {
        name: "Синхронная preemption",
        description:
            "Runtime ожидает, пока goroutine достигнет безопасной точки, в которой её состояние можно сохранить.",

        steps: [
            {
                title: "G1 долго выполняет вычисления",
                description:
                    "G1 занимает процессор и выполняет вычисления без блокирующих операций.",
                goroutineState: "Running",
                machineState: "Выполняет G1",
                processorState: "Занят G1",
                queueState: "G2 ожидает",
                activeNode: "G",
                event: "G1 долго использует процессор.",
            },
            {
                title: "Runtime запрашивает остановку",
                description:
                    "Планировщик замечает, что G1 работает слишком долго, и создаёт запрос на preemption.",
                goroutineState: "Running",
                machineState: "Запрос остановки",
                processorState: "Ожидает точку",
                queueState: "G2 ожидает",
                activeNode: "Q",
                event: "Runtime запросил остановку G1.",
            },
            {
                title: "G1 достигает безопасной точки",
                description:
                    "При вызове функции или другой безопасной операции runtime может остановить G1.",
                goroutineState: "Preempted",
                machineState: "Сохраняет G1",
                processorState: "Освобождается",
                queueState: "G1 и G2 готовы",
                activeNode: "P",
                event: "Состояние G1 сохранено.",
            },
            {
                title: "Планировщик запускает G2",
                description:
                    "G1 возвращается в очередь, а процессор передаётся другой готовой goroutine.",
                goroutineState: "Runnable",
                machineState: "Выполняет G2",
                processorState: "Занят G2",
                queueState: "G1 ожидает",
                activeNode: "M",
                event: "G2 начала выполнение.",
            },
        ],
    },

    asynchronous: {
        name: "Асинхронная preemption",
        description:
            "Runtime может остановить долго работающую goroutine с помощью сигнала операционной системы.",

        steps: [
            {
                title: "G1 занимает процессор",
                description:
                    "G1 выполняет долгий цикл и не вызывает функции, поэтому безопасная точка долго не появляется.",
                goroutineState: "Running",
                machineState: "Выполняет G1",
                processorState: "Занят G1",
                queueState: "G2 ожидает",
                activeNode: "G",
                event: "G1 выполняет долгий цикл.",
            },
            {
                title: "Sysmon обнаруживает задержку",
                description:
                    "Служебный поток sysmon замечает, что G1 слишком долго не отдаёт процессор.",
                goroutineState: "Running",
                machineState: "Под наблюдением",
                processorState: "Занят G1",
                queueState: "G2 ожидает",
                activeNode: "Q",
                event: "Sysmon обнаружил долгое выполнение.",
            },
            {
                title: "Runtime отправляет сигнал",
                description:
                    "Системный поток получает специальный сигнал, после чего выполнение G1 останавливается.",
                goroutineState: "Preempted",
                machineState: "Получил сигнал",
                processorState: "Освобождается",
                queueState: "G1 и G2 готовы",
                activeNode: "P",
                event: "G1 была остановлена сигналом.",
            },
            {
                title: "G2 получает процессор",
                description:
                    "G1 возвращается в очередь, а планировщик запускает следующую готовую goroutine.",
                goroutineState: "Runnable",
                machineState: "Выполняет G2",
                processorState: "Занят G2",
                queueState: "G1 ожидает",
                activeNode: "M",
                event: "G2 получила процессор.",
            },
        ],
    },
};