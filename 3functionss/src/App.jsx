// ============================================================
// Задание 1 — Использование функций в React
// ============================================================
function Lesson1() {
  function getDigitsSum(num) {
    return String(num)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);
  }

  return (
    <div>
      Сумма цифр числа 123: {getDigitsSum(123)}
    </div>
  );
}

// ============================================================
// Задание 2 — Вызов функций внутри тегов
// ============================================================
function Lesson2() {
  function getDigitsSum(num) {
    return String(num)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);

  }

  return (
    <p>Сумма цифр числа 12345: {getDigitsSum(12345)}</p>
  );
}

// ============================================================
// Задание 3 — Навешивание событий в JSX
// ============================================================
function Lesson3() {
  function show1() {
    alert(1);
  }

  function show2() {
    alert(2);
  }

  return (
    <div>
      <button onClick={show1}>act1</button>
      <button onClick={show2}>act2</button>
    </div>
  );
}

// ============================================================
// Задание 4 — Параметры в функции JSX
// ============================================================
function Lesson4() {
  function showMess(text) {
    alert(text);
  }

  return (
    <div>
      <button onClick={() => showMess(1)}>act1</button>
      <button onClick={() => showMess(2)}>act2</button>
      <button onClick={() => showMess(3)}>act3</button>
    </div>
  );
}

// ============================================================
// Задание 5 — Объект Event в React
// ============================================================
function Lesson5() {
  function handleEvent(event) {
    console.log(event);
  }

  function handleTarget(event) {
    console.log(event.target);
  }

  return (
    <div>
      <button onClick={handleEvent}>Вывести Event в консоль</button>
      <button onClick={handleTarget}>Вывести event.target в консоль</button>
    </div>
  );
}

// ============================================================
// Задание 6 — Объект Event при передаче параметров
// ============================================================
function Lesson6() {
  // Задание 2: функция с двумя параметрами
  function func2(arg1, arg2) {
    console.log(arg1, arg2);
  }

  // Задание 3: event первым параметром
  function func3(event, arg1) {
    console.log(event, arg1);
  }

  // Задание 4: event вторым параметром (между первым и третьим)
  function func4(arg1, event, arg2) {
    console.log(arg1, event, arg2);
  }

  return (
    <div>
      <button onClick={() => func2("param1", "param2")}>
        2 параметра (без event)
      </button>
      <button onClick={(event) => func3(event, "param1")}>
        event первым
      </button>
      <button onClick={(event) => func4("param1", event, "param2")}>
        event вторым
      </button>
    </div>
  );
}

// ============================================================
// Данные заданий
// ============================================================
const LESSONS = [
  { num: 1, title: "Использование функций в React", component: Lesson1 },
  { num: 2, title: "Вызов функций внутри тегов", component: Lesson2 },
  { num: 3, title: "Навешивание событий в JSX", component: Lesson3 },
  { num: 4, title: "Параметры в функции JSX", component: Lesson4 },
  { num: 5, title: "Объект Event в React", component: Lesson5 },
  { num: 6, title: "Объект Event при передаче параметров", component: Lesson6 },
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
      <h1 style={styles.pageTitle}>Функции</h1>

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