import React from "react";

// ============================================================
// Стили страницы (как ты дал)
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


function Task2() {
  const box = {
    width: "200px",
    border: "2px solid brown",
    padding: "10px",
    textAlign: "center",
  };

  const text = {
    color: "orangered",
    fontWeight: "bold",
  };

  return (
    <div style={box}>
      <p style={text}>Inline styles через объект</p>
      <p style={{ fontStyle: "italic", color: "brown" }}>
        Второй элемент
      </p>
    </div>
  );
}

// ============================================================
// TASK 3 — стили из "отдельного файла" (имитация)
// ============================================================
const externalStyles = {
  class1: { padding: "10px", border: "2px solid #444" },
  class2: { color: "blue", fontWeight: "bold" },
};

function Task3() {
  return (
    <div style={externalStyles.class1}>
      <p style={externalStyles.class2}>
        Стили якобы из styles.js
      </p>
    </div>
  );
}

// ============================================================
// TASK 4 — inline style прямо в JSX
// ============================================================
function Task4() {
  return (
    <div
      style={{
        padding: "10px",
        border: "2px solid green",
      }}
    >
      <p style={{ color: "orange", fontWeight: "bold" }}>
        Inline style прямо в JSX
      </p>
    </div>
  );
}

// ============================================================
// TASK 5 — переменные стилей
// ============================================================
function Task5() {
  const color = "orangered";
  const weight = "bold";

  return (
    <div style={{ padding: "10px" }}>
      <p style={{ color, fontWeight: weight }}>
        Стили через переменные
      </p>
    </div>
  );
}

// ============================================================
// TASK 6 — styled-components (псевдо демонстрация)
// ============================================================
function Task6() {
  return (
    <div>
      <p>
        Task6: styled-components — это библиотека CSS-in-JS.
        <br />
        Здесь в реальном проекте создаются компоненты со стилями.
      </p>
    </div>
  );
}

// ============================================================
// TASK 7 — props (демо)
// ============================================================
function Task7() {
  const Button = ({ disabled }) => (
    <button disabled={disabled}>
      {disabled ? "disabled" : "active"}
    </button>
  );

  return (
    <div>
      <Button disabled />
      <Button />
    </div>
  );
}

// ============================================================
// TASK 8 — условные пропсы
// ============================================================
function Task8() {
  const getStyle = (warn) => ({
    background: warn ? "yellow" : "green",
    color: warn ? "red" : "white",
    padding: "10px",
    margin: "5px",
  });

  return (
    <div>
      <button style={getStyle(true)}>warn</button>
      <button style={getStyle(false)}>ok</button>
    </div>
  );
}

// ============================================================
// TASK 9 — расширение компонента
// ============================================================
function Task9() {
  const Base = {
    padding: "10px",
    border: "2px solid black",
  };

  const Special = {
    ...Base,
    background: "green",
    color: "white",
  };

  return (
    <div>
      <div style={Base}>Base div</div>
      <div style={Special}>Extended div</div>
    </div>
  );
}

// ============================================================
// TASK 10 — CSS modules (демо)
// ============================================================
function Task10() {
  const styles = {
    btn1: { background: "orange" },
    btn2: { background: "red" },
  };

  return (
    <div>
      <button style={styles.btn1}>btn1</button>
      <button style={styles.btn2}>btn2</button>
    </div>
  );
}

// ============================================================
// TASK 11 — layout modules (демо)
// ============================================================
function Task11() {
  return (
    <div style={{ border: "2px solid #ccc", padding: 10 }}>
      <h3>CSS Modules layout demo</h3>
      <div style={{ display: "flex", gap: 10 }}>
        <button>Left</button>
        <button>Right</button>
      </div>
    </div>
  );
}

// ============================================================
// TASK 12 — composes (демо)
// ============================================================
function Task12() {
  const common = {
    fontSize: "14px",
    borderRadius: "5px",
  };

  const btn1 = {
    ...common,
    background: "orange",
  };

  const btn2 = {
    ...common,
    background: "red",
  };

  return (
    <div>
      <button style={btn1}>btn1</button>
      <button style={btn2}>btn2</button>
    </div>
  );
}

// ============================================================
// TASK 13 — финальный (тени и общий стиль)
// ============================================================
function Task13() {
  const base = {
    padding: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
    fontWeight: "bold",
  };

  return (
    <div>
      <input style={base} placeholder="input 1" />
      <input style={base} placeholder="input 2" />
      <input style={base} placeholder="input 3" />
    </div>
  );
}

// ============================================================
// TASKS ARRAY
// ============================================================
const TASKS = [
  { num: 1, title: "Inline styles объект", component: Task2 },
  { num: 2, title: "Стили из файла", component: Task3 },
  { num: 3, title: "Inline JSX style", component: Task4 },
  { num: 4, title: "Переменные стилей", component: Task5 },
  { num: 5, title: "Props в компонентах", component: Task7 },
  { num: 6, title: "Условные стили", component: Task8 },
  { num: 7, title: "Расширение стилей", component: Task9 },
  { num: 8, title: "CSS Modules (demo)", component: Task10 },
  { num: 9, title: "Layout стили", component: Task11 },
  { num: 10, title: "Composes", component: Task12 },
  { num: 11, title: "Финальные тени", component: Task13 },
];

// ============================================================
// APP
// ============================================================
export default function App() {
  return (
    <div style={styles.page}>
      <h1 style={styles.pageTitle}>Стилизация</h1>

      {TASKS.map((task) => {
        const C = task.component;
        return (
          <div key={task.num} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.badge}>Задание {task.num}</span>
              <h2 style={styles.cardTitle}>{task.title}</h2>
            </div>

            <div style={styles.cardBody}>
              <C />
            </div>
          </div>
        );
      })}
    </div>
  );
}