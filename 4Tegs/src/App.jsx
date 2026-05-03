// ============================================================
// Задание 1 — Теги в массивах JSX
// ============================================================
function Lesson1() {
  const arr = [
    <li key={0}>1</li>,
    <li key={1}>2</li>,
    <li key={2}>3</li>,
    <li key={3}>4</li>,
    <li key={4}>5</li>,
  ];

  return <ul>{arr}</ul>;
}

// ============================================================
// Задание 2 — Формирование массива тегов в цикле
// ============================================================
function Lesson2() {
  const arr = [];

  for (let i = 1; i <= 5; i++) {
    arr.push(<li key={i}>{i}</li>);
  }

  return <ul>{arr}</ul>;
}

// ============================================================
// Задание 3 — Формирование тегов из массива с данными
// ============================================================
function Lesson3() {
  const arr = ["a", "b", "c", "d", "e"];

  const res = arr.map(function (item, index) {
    return <li key={index}>{item}</li>;
  });

  return <ul>{res}</ul>;
}

// ============================================================
// Задание 4 — Уникальные ключи в массиве тегов
// ============================================================
function Lesson4() {
  const arr = ["a", "b", "c", "d", "e"];

  const res = arr.map(function (item, index) {
    return <li key={index}>{item}</li>;
  });

  return <ul>{res}</ul>;
}

// ============================================================
// Задание 5 — Вывод массива объектов
// ============================================================
const users5 = [
  { name: "user1", surn: "surn1", age: 30 },
  { name: "user2", surn: "surn2", age: 31 },
  { name: "user3", surn: "surn3", age: 32 },
];

function Lesson5() {
  const res = users5.map(function (item, index) {
    return (
      <li key={index}>
        <span>{item.name}</span> <span>{item.surn}</span> — {item.age}
      </li>
    );
  });

  return <ul>{res}</ul>;
}

// ============================================================
// Задание 6 — Уникальные ключи через id
// ============================================================
const users6 = [
  { id: 1, name: "user1", surn: "surn1", age: 30 },
  { id: 2, name: "user2", surn: "surn2", age: 31 },
  { id: 3, name: "user3", surn: "surn3", age: 32 },
];

function Lesson6() {
  const res = users6.map(function (item) {
    return (
      <li key={item.id}>
        <span>{item.name}</span> <span>{item.surn}</span> — {item.age}
      </li>
    );
  });

  return <ul>{res}</ul>;
}

// ============================================================
// Задание 7 — Вывод массива объектов в виде таблицы
// ============================================================
const users7 = [
  { id: 1, name: "user1", surn: "surn1", age: 30 },
  { id: 2, name: "user2", surn: "surn2", age: 31 },
  { id: 3, name: "user3", surn: "surn3", age: 32 },
];

function Lesson7() {
  const rows = users7.map(function (item) {
    return (
      <tr key={item.id}>
        <td>{item.id}</td>
        <td>{item.name}</td>
        <td>{item.surn}</td>
        <td>{item.age}</td>
      </tr>
    );
  });

  return (
    <table>
      <thead>
        <tr>
          <td>id</td>
          <td>имя</td>
          <td>фамилия</td>
          <td>возраст</td>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

// ============================================================
// Данные заданий
// ============================================================
const LESSONS = [
  { num: 1, title: "Теги в массивах JSX", component: Lesson1 },
  { num: 2, title: "Формирование массива тегов в цикле", component: Lesson2 },
  { num: 3, title: "Формирование тегов из массива с данными", component: Lesson3 },
  { num: 4, title: "Уникальные ключи в массиве тегов", component: Lesson4 },
  { num: 5, title: "Вывод массива объектов", component: Lesson5 },
  { num: 6, title: "Уникальные ключи через id", component: Lesson6 },
  { num: 7, title: "Вывод массива объектов в виде таблицы", component: Lesson7 },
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
      <h1 style={styles.pageTitle}>Формирование тегов</h1>

      {LESSONS.map((lesson) => {
        const LessonComponent = lesson.component;
        return (
          <div key={lesson.num} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.badge}>Задание {lesson.num}</span>
              <h2 style={styles.cardTitle}>{lesson.title}</h2>
            </div>
            <div style={styles.cardBody}>
              <LessonComponent />
            </div>
          </div>
        );
      })}
    </div>
  );
}