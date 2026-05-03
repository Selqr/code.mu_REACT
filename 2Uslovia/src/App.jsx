// ============================================================
// Задание 1 — Показ по условию
// ============================================================
function Task1() {
  let text;
  const isAdult = true;

  if (isAdult) {
    text = <p>Вам уже есть 18 лет — добро пожаловать!</p>;
  } else {
    text = <p>Вам ещё нет 18 лет — доступ закрыт.</p>;
  }

  return <div>{text}</div>;
}

// ============================================================
// Задание 2 — Условия для возврата тега
// ============================================================
function Task2() {
  const isAdmin = true;

  let content;

  if (isAdmin) {
    content = (
      <div>
        <p>Панель администратора</p>
        <p>Добро пожаловать, admin!</p>
      </div>
    );
  }

  return content;
}

// ============================================================
// Задание 3 — Тернарный оператор
// ============================================================
function Task3() {
  const age = 19;

  return (
    <div>
      {age > 18
        ? <p>Вам больше 18 лет — доступ разрешён.</p>
        : <p>Вам меньше 18 лет — доступ запрещён.</p>
      }
    </div>
  );
}

// ============================================================
// Задание 4 — Оператор &&
// ============================================================
function Task4() {
  const isAuth = true;

  return (
    <div>
      {isAuth && <p>Вы авторизованы</p>}
    </div>
  );
}

// ============================================================
// Задание 5 — Инвертирование для условий
// ============================================================
function Task5() {
  const isAuth = false;

  return (
    <div>
      {!isAuth && <p>Пожалуйста, авторизуйтесь</p>}
    </div>
  );
}

// ============================================================
// Данные заданий
// ============================================================
const TASKS = [
  { num: 1, title: "Показ по условию", component: Task1 },
  { num: 2, title: "Условия для возврата тега", component: Task2 },
  { num: 3, title: "Тернарный оператор", component: Task3 },
  { num: 4, title: "Оператор &&", component: Task4 },
  { num: 5, title: "Инвертирование для условий", component: Task5 },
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
      <h1 style={styles.pageTitle}>Условия в JSX — все задания</h1>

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