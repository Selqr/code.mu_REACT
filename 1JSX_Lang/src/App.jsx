
import React, { useState } from 'react';

// ============================================================
// Задание 2 — Вложенные теги
// ============================================================
function Task2() {
  return (
    <ul>
      <li>Элемент 1</li>
      <li>Элемент 2</li>
      <li>Элемент 3</li>
      <li>Элемент 4</li>
      <li>Элемент 5</li>
      <li>Элемент 6</li>
      <li>Элемент 7</li>
      <li>Элемент 8</li>
      <li>Элемент 9</li>
      <li>Элемент 10</li>
    </ul>
  );
}

// ============================================================
// Задание 3 — Return и снос тега вниз
// ============================================================
function Task3() {
  return (
    <ul>
      <li>text1</li>
      <li>text2</li>
      <li>text3</li>
    </ul>
  );
}

// ============================================================
// Задание 4 — Несколько тегов в return
// ============================================================
function Task4() {
  const withDiv = (
    <div>
      <ul>
        <li>Список А, пункт 1</li>
        <li>Список А, пункт 2</li>
      </ul>
      <ul>
        <li>Список Б, пункт 1</li>
        <li>Список Б, пункт 2</li>
      </ul>
    </div>
  );

  const withFragment = (
    <>
      <ul>
        <li>Список В, пункт 1</li>
        <li>Список В, пункт 2</li>
      </ul>
      <ul>
        <li>Список Г, пункт 1</li>
        <li>Список Г, пункт 2</li>
      </ul>
    </>
  );

  return (
    <>
      <p>Способ 1 — div-обёртка:</p>
      {withDiv}
      <p>Способ 2 — Fragment:</p>
      {withFragment}
    </>
  );
}

// ============================================================
// Задание 5 — Незакрытые теги
// ============================================================
function Task5() {
  return (
    <>
      <input type="text" placeholder="input" />
    </>
  );
}

// ============================================================
// Задание 6 — Пустые теги
// ============================================================
function Task6() {
  return (
    <>
      <p>Три пустых инпута:</p>
      <input />
      <input />
      <input />
    </>
  );
}

// ============================================================
// Задание 7 — Вставка переменных
// ============================================================
function Task7() {
  const str1 = "Первый абзац";
  const str2 = "Второй абзац";

  return (
    <div>
      <p>{str1}</p>
      <p>{str2}</p>
    </div>
  );
}

// ============================================================
// Задание 8 — Нюансы вставки переменных
// ============================================================
function Task8() {
  const name = "user";
  const age = "30";

  return (
    <div>
      name: {name}, age: {age}
    </div>
  );
}

// ============================================================
// Задание 9 — Вставка массивов
// ============================================================
function Task9() {
  const arr = [1, 2, 3, 4, 5];

  return (
    <ul>
      <li>{arr[0]}</li>
      <li>{arr[1]}</li>
      <li>{arr[2]}</li>
      <li>{arr[3]}</li>
      <li>{arr[4]}</li>
    </ul>
  );
}

// ============================================================
// Задание 10 — Вставка объектов
// ============================================================
function Task10() {
  const obj = { name: "john", surname: "smit" };

  return (
    <p>
      name: <span>{obj.name}</span>, <br />
      surname: <span>{obj.surname}</span>
    </p>
  );
}

// ============================================================
// Задание 11 — Вставка переменных в атрибуты
// ============================================================
function Task11() {
  const attr = "block";

  return (
    <div id={attr}>
      id этого дива равен &quot;{attr}&quot;
    </div>
  );
}

// ============================================================
// Задание 12 — Несколько тегов в константе
// ============================================================
function Task12() {
  const li1 = <li>text1</li>;
  const li2 = <li>text2</li>;
  const li3 = <li>text3</li>;

  return (
    <ul>
      {li1}
      {li2}
      {li3}
    </ul>
  );
}

// ============================================================
// Задание 13 — Теги на разных строках в константе
// ============================================================
function Task13() {
  const items = (
    <>
      <li>text1</li>
      <li>text2</li>
      <li>text3</li>
    </>
  );

  return <ul>{items}</ul>;
}

// ============================================================
// Задание 14 — Закрытость тегов
// ============================================================
function Task14() {
  return (
    <div>
      <input type="text" />
      <br />
      <input type="text" />
      <br />
      <input type="text" />
    </div>
  );
}

// ============================================================
// Задание 15 — Корректность вёрстки (таблицы)
// ============================================================
function Task15() {
  return (
    <table>
      <tbody>
        <tr>
          <td>1</td>
          <td>2</td>
          <td>3</td>
        </tr>
        <tr>
          <td>4</td>
          <td>5</td>
          <td>6</td>
        </tr>
        <tr>
          <td>7</td>
          <td>8</td>
          <td>9</td>
        </tr>
      </tbody>
    </table>
  );
}

// ============================================================
// Задание 16 — JavaScript внутри JSX
// ============================================================
function Task16() {
  const num1 = 3;
  const num2 = 2;
  const name = "john";
  const surname = "smit";
  const num = 4;

  return (
    <>
      <p>result: {num1 ** num2}</p>
      <p>result: {name + " " + surname}</p>
      <p>result: {Math.sqrt(num)}</p>
    </>
  );
}

// ============================================================
// Данные Задание
// ============================================================
const TASKS = [

  { num: 1, title: "Вложенные теги", component: Task2 },
  { num: 2, title: "Return и снос тега", component: Task3 },
  { num: 3, title: "Несколько тегов в return", component: Task4 },
  { num: 4, title: "Незакрытые теги", component: Task5 },
  { num: 5, title: "Пустые теги", component: Task6 },
  { num: 6, title: "Вставка переменных", component: Task7 },
  { num: 7, title: "Нюансы вставки", component: Task8 },
  { num: 8, title: "Вставка массивов", component: Task9 },
  { num: 9, title: "Вставка объектов", component: Task10 },
  { num: 10, title: "Переменные в атрибутах", component: Task11 },
  { num: 11, title: "Несколько тегов в константе", component: Task12 },
  { num: 12, title: "Теги на разных строках", component: Task13 },
  { num: 13, title: "Закрытость тегов", component: Task14 },
  { num: 14, title: "Корректность вёрстки", component: Task15 },
  { num: 15, title: "JavaScript в JSX", component: Task16 },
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
      <h1 style={styles.pageTitle}>Язык JSX</h1>

      {TASKS.map((lesson) => {
        return (
          <div key={lesson.num} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.badge}>Задание {lesson.num}</span>
              <h2 style={styles.cardTitle}>{lesson.title}</h2>
            </div>
            <div style={styles.cardBody}>
              <lesson.component />
            </div>
          </div>
        );
      })}
    </div>
  );
}