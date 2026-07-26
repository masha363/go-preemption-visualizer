import "./ComparisonTable.css";
function ComparisonTable() {
    const rows = [
        {
            mechanism: "Блокирующая операция",
            trigger: "Ожидание ввода-вывода или системного вызова",
            stopMethod: "Goroutine добровольно перестаёт выполняться",
            advantage: "Простая и естественная передача процессора",
            limitation: "Работает только при блокирующей операции",
        },
        {
            mechanism: "Синхронная preemption",
            trigger: "Запрос runtime на остановку",
            stopMethod: "Остановка в безопасной точке",
            advantage: "Безопасное сохранение состояния goroutine",
            limitation: "Нужно дождаться безопасной точки",
        },
        {
            mechanism: "Асинхронная preemption",
            trigger: "Сигнал от runtime",
            stopMethod: "Принудительная остановка выполняющейся goroutine",
            advantage: "Можно остановить долгий цикл без вызовов функций",
            limitation: "Механизм сложнее для runtime",
        },
    ];

    return (
        <section className="comparison-table-section">
            <div className="section-heading">
                <div>
                    <span className="section-number">06</span>
                    <h2>Сравнение механизмов</h2>
                </div>

                <p>
                    Основные различия между способами передачи
                    процессора другой goroutine.
                </p>
            </div>

            <div className="comparison-table-wrapper">
                <table className="comparison-table">
                    <thead>
                    <tr>
                        <th>Механизм</th>
                        <th>Причина</th>
                        <th>Способ остановки</th>
                        <th>Преимущество</th>
                        <th>Ограничение</th>
                    </tr>
                    </thead>

                    <tbody>
                    {rows.map((row) => (
                        <tr key={row.mechanism}>
                            <td>
                                <strong>{row.mechanism}</strong>
                            </td>
                            <td>{row.trigger}</td>
                            <td>{row.stopMethod}</td>
                            <td>{row.advantage}</td>
                            <td>{row.limitation}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default ComparisonTable;