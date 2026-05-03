import { nanoid } from "nanoid";

// ============================================================
// Вспомогательная функция генерации id
// ============================================================
function id() {
  return nanoid();
}

// ============================================================
// Задание 1 — Генерация id в React
// ============================================================
function Task1() {
  const nanoId = nanoid();

  return (
    <div>
      <p>nanoid: {nanoId}</p>
    </div>
  );
}

// ============================================================
// Задание 2 — Функция для генерации id в React
// ============================================================
function Task2() {
  const generatedId = id();

  return (
    <div>
      <p>id() через nanoid: {generatedId}</p>
    </div>
  );
}

// ============================================================
// Задание 3 — Использование функции id в React
// ============================================================
function Task3() {
  const users = [
    { id: id(), name: "user1", age: 30 },
    { id: id(), name: "user2", age: 31 },
    { id: id(), name: "user3", age: 32 },
  ];

  const rows = users.map((item) => (
    <tr key={item.id}>
      <td>{item.id}</td>
      <td>{item.name}</td>
      <td>{item.age}</td>
    </tr>
  ));

  return (
    <table>
      <thead>
        <tr>
          <td>id</td>
          <td>name</td>
          <td>age</td>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

// ============================================================
// Данные заданий
// ============================================================
const TASKS = [
  { num: 1, title: "Генерация id в React", component: Task1 },
  { num: 2, title: "Функция для генерации id в React", component: Task2 },
  { num: 3, title: "Использование функции id в React", component: Task3 },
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
      <h1 style={styles.pageTitle}>ID в React</h1>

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