import { useState } from "react";

// ============================================================
// Задание 1 — Использование стейтов в React
// ============================================================
function Task1() {
  const [name, setName] = useState("John");
  const [surname, setSurname] = useState("Doe");
  const [age, setAge] = useState(25);

  return (
    <div>
      <p>Имя: {name}</p>
      <p>Фамилия: {surname}</p>
      <p>Возраст: {age}</p>
    </div>
  );
}

// ============================================================
// Задание 2 — Реактивность стейтов в React
// ============================================================
function Task2() {
  const [name, setName] = useState("John");
  const [surname, setSurname] = useState("Doe");

  return (
    <div>
      <p>Имя: {name}</p>
      <p>Фамилия: {surname}</p>
      <button onClick={() => setName("Jane")}>Изменить имя</button>
      <button onClick={() => setSurname("Smith")}>Изменить фамилию</button>
    </div>
  );
}

// ============================================================
// Задание 3 — Логическое значение в стейте в React
// ============================================================
function Task3() {
  const [isBanned, setIsBanned] = useState(false);

  return (
    <div>
      <p>Статус: {isBanned ? "Забанен" : "Не забанен"}</p>

      {/* Задание 3.1: две кнопки всегда видны */}
      <button onClick={() => setIsBanned(true)}>Забанить</button>
      <button onClick={() => setIsBanned(false)}>Разбанить</button>

      {/* Задание 3.2: видна только нужная кнопка */}
      <p>Только нужная кнопка:</p>
      {isBanned
        ? <button onClick={() => setIsBanned(false)}>Разбанить</button>
        : <button onClick={() => setIsBanned(true)}>Забанить</button>
      }
    </div>
  );
}

// ============================================================
// Задание 4 — Счётчик на стейтах в React
// ============================================================
function Task4() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>−</button>
    </div>
  );
}

// ============================================================
// Данные заданий
// ============================================================
const TASKS = [
  { num: 1, title: "Использование стейтов в React", component: Task1 },
  { num: 2, title: "Реактивность стейтов в React", component: Task2 },
  { num: 3, title: "Логическое значение в стейте", component: Task3 },
  { num: 4, title: "Счётчик на стейтах в React", component: Task4 },
];

// ============================================================
// Стили
// ============================================================
const styles = {
  page: {
    maxWidth: 720,
    margin: "0 auto",
    padding: "2rem 1.5rem",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    background: "#f8f8f6",
    minHeight: "100vh",
    color: "#1a1a1a",
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: 700,
    marginBottom: "2rem",
    color: "#1a1a2e",
    borderBottom: "2px solid #e0e0f0",
    paddingBottom: "0.75rem",
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e4e4ee",
    borderRadius: 10,
    marginBottom: "1.25rem",
    overflow: "hidden",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "0.75rem 1.25rem",
    background: "#f0f0fa",
    borderBottom: "1px solid #e4e4ee",
  },
  badge: {
    fontSize: 11,
    fontWeight: 700,
    color: "#5050b8",
    background: "#e0e0f8",
    padding: "2px 8px",
    borderRadius: 5,
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: "#1a1a2e",
    margin: 0,
  },
  cardBody: {
    padding: "1rem 1.25rem",
    fontSize: 14,
    lineHeight: 1.7,
    color: "#2a2a2a",
  },
};

// ============================================================
// Основной компонент
// ============================================================
export default function App() {
  return (
    <div style={styles.page}>
      <h1 style={styles.pageTitle}>Стейты</h1>

      {TASKS.map((task) => {
        const TaskComponent = task.component;
        return (
          <div key={task.num} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.badge}>Задание {task.num}</span>
              <h2 style={styles.cardTitle}>{task.title}</h2>
            </div>
            <div style={styles.cardBody}>
              <TaskComponent />
            </div>
          </div>
        );
      })}
    </div>
  );
}