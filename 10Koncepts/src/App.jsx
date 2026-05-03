import { useState } from "react";

function TempInp({ temp, setTemp }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>Введите температуру (C): </label>
      <input
        type="number"
        value={temp}
        onChange={(e) => setTemp(e.target.value)}
        placeholder="Например: 25"
        style={{ padding: "4px 8px", marginLeft: "8px" }}
      />
    </div>
  );
}

function Verdict({ temp }) {
  const tempNum = parseFloat(temp);

  let text;
  if (isNaN(tempNum)) {
    text = "Пожалуйста, введите число";
  } else if (tempNum < 0) {
    text = "Вода твёрдая (лёд)";
  } else if (tempNum <= 100) {
    text = "Вода жидкая";
  } else {
    text = "Вода газообразная (пар)";
  }

  return <p style={{ fontWeight: "bold", fontSize: "1.1em", marginTop: "10px" }}>{text}</p>;
}

function Task1() {
  const [temp, setTemp] = useState(0);

  return (
    <div>
      <p><strong>Калькулятор агрегатного состояния воды</strong></p>
      <TempInp temp={temp} setTemp={setTemp} />
      <Verdict temp={temp} />
    </div>
  );
}

function VolumeSync() {
  const [volume, setVolume] = useState(50);

  return (
    <div style={{ marginBottom: "15px", padding: "10px", background: "#f9f9f9", borderRadius: "6px" }}>
      <p style={{ margin: "0 0 8px 0", fontSize: "14px" }}><strong>2.1 Громкость:</strong></p>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
        <input
          type="number"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          style={{ width: "60px", padding: "2px 4px" }}
        />
      </div>
    </div>
  );
}

function TodoFilter() {
  const [filter, setFilter] = useState("all");
  const todos = [
    { id: 1, text: "Купить хлеб", done: false },
    { id: 2, text: "Помыть посуду", done: true },
    { id: 3, text: "Написать код", done: false },
  ];

  const visibleTodos = todos.filter(todo => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });

  return (
    <div style={{ marginBottom: "15px", padding: "10px", background: "#f9f9f9", borderRadius: "6px" }}>
      <p style={{ margin: "0 0 8px 0", fontSize: "14px" }}><strong>2.2 Фильтр задач:</strong></p>
      <div style={{ marginBottom: "8px" }}>
        {["all", "active", "completed"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              marginRight: "5px",
              padding: "2px 8px",
              fontSize: "12px",
              background: filter === f ? "#5050b8" : "#e0e0f8",
              color: filter === f ? "#fff" : "#5050b8",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            {f === "all" ? "Все" : f === "active" ? "Активные" : "Выполненные"}
          </button>
        ))}
      </div>
      <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "13px" }}>
        {visibleTodos.map(todo => (
          <li key={todo.id}>{todo.text} {todo.done && "✓"}</li>
        ))}
      </ul>
    </div>
  );
}

function ThemePreview() {
  const [theme, setTheme] = useState("light");
  const isDark = theme === "dark";

  return (
    <div style={{ padding: "10px", background: "#f9f9f9", borderRadius: "6px" }}>
      <p style={{ margin: "0 0 8px 0", fontSize: "14px" }}><strong>2.3 Тема оформления:</strong></p>
      <button
        onClick={() => setTheme(isDark ? "light" : "dark")}
        style={{
          padding: "4px 12px",
          background: isDark ? "#333" : "#fff",
          color: isDark ? "#fff" : "#000",
          border: `2px solid ${isDark ? "#555" : "#ccc"}`,
          borderRadius: "4px",
          cursor: "pointer",
          marginBottom: "10px"
        }}
      >
        Переключить на {isDark ? "светлую" : "тёмную"} тему
      </button>
      <div style={{
        padding: "12px",
        borderRadius: "6px",
        background: isDark ? "#222" : "#fff",
        color: isDark ? "#eee" : "#222",
        border: `1px solid ${isDark ? "#444" : "#ddd"}`
      }}>
        <p style={{ margin: 0, fontSize: "13px" }}>Превью: текущая тема — <strong>{theme}</strong></p>
      </div>
    </div>
  );
}

function Task2() {
  return (
    <div>
      <VolumeSync />
      <TodoFilter />
      <ThemePreview />
    </div>
  );
}

function Task3() {
  const [celsius, setCelsius] = useState(0);
  const fahrenheit = (celsius * 9 / 5) + 32;

  const handleCelsiusChange = (e) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) setCelsius(val);
  };

  const handleFahrenheitChange = (e) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) {
      setCelsius((val - 32) * 5 / 9);
    }
  };

  return (
    <div>
      <p><strong>Синхронизация температур:</strong></p>
      <div style={{ marginBottom: "8px" }}>
        <label>C: </label>
        <input
          type="number"
          value={celsius}
          onChange={handleCelsiusChange}
          style={{ width: "80px", padding: "2px 4px" }}
        />
      </div>
      <div>
        <label>F: </label>
        <input
          type="number"
          value={Math.round(fahrenheit * 100) / 100}
          onChange={handleFahrenheitChange}
          style={{ width: "80px", padding: "2px 4px" }}
        />
      </div>
    </div>
  );
}

function getSum(arr) {
  let res = 0;
  for (let elem of arr) {
    res += +elem;
  }
  return res;
}

function Task4() {
  const [value, setValue] = useState("");
  const [nums, setNums] = useState([1, 2, 3]);
  const sum = getSum(nums);

  function handleChange(event) {
    setValue(event.target.value);
  }

  function handleBlur(event) {
    const newVal = event.target.value;
    if (newVal.trim() !== "" && !isNaN(+newVal)) {
      setNums([...nums, +newVal]);
    }
    setValue("");
  }

  return (
    <div>
      <p><strong>Сумма массива:</strong> <span style={{ fontWeight: "bold" }}>{sum}</span></p>
      <p style={{ fontSize: "13px", color: "#666" }}>Массив: [{nums.join(", ")}]</p>
      <input
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="Введите число и нажмите Enter"
        style={{ padding: "4px 8px" }}
      />
    </div>
  );
}

function Task5() {
  const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
  const [editIndex, setEditIndex] = useState(null);
  const currentValue = editIndex !== null ? notes[editIndex] : "";

  function startEdit(index) {
    setEditIndex(index);
  }

  function changeItem(event) {
    if (editIndex === null) return;
    const newValue = event.target.value;
    const newNotes = notes.map((note, i) =>
      i === editIndex ? newValue : note
    );
    setNotes(newNotes);
  }

  function finishEdit() {
    setEditIndex(null);
  }

  return (
    <div>
      <p><strong>Кликните на число для редактирования:</strong></p>
      <div style={{ marginBottom: "10px" }}>
        {notes.map((note, index) => (
          <span
            key={index}
            onClick={() => startEdit(index)}
            style={{
              display: "inline-block",
              margin: "2px 5px",
              padding: "4px 8px",
              background: editIndex === index ? "#5050b8" : "#e0e0f8",
              color: editIndex === index ? "#fff" : "#1a1a2e",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            {note}
          </span>
        ))}
      </div>

      {editIndex !== null && (
        <div>
          <input
            value={currentValue}
            onChange={changeItem}
            onBlur={finishEdit}
            autoFocus
            style={{ padding: "4px 8px", marginRight: "5px" }}
          />
          <button onClick={finishEdit} style={{ padding: "4px 8px" }}>Готово</button>
        </div>
      )}
    </div>
  );
}

const TASKS = [
  {
    num: 1,
    title: "Подъём состояния: калькулятор температуры",
    component: Task1,
  },
  {
    num: 2,
    title: "Три примера подъёма состояния",
    component: Task2,
  },
  {
    num: 3,
    title: "Единый источник: F ⇄ C",
    component: Task3,
  },
  {
    num: 4,
    title: "Исправление: сумма массива",
    component: Task4,
  },
  {
    num: 5,
    title: "Исправление: редактирование массива",
    component: Task5,
  },
];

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
  taskDesc: {
    fontSize: 13,
    color: "#666",
    marginBottom: "12px",
    fontStyle: "italic",
    background: "#f9f9f9",
    padding: "8px 10px",
    borderRadius: "4px",
    borderLeft: "3px solid #5050b8"
  }
};

export default function App() {
  return (
    <div style={styles.page}>
      <h1 style={styles.pageTitle}>Концепции</h1>

      {TASKS.map(task => {
        const C = task.component;
        return (
          <div key={task.num} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.badge}>#{task.num}</span>
              <h3 style={styles.cardTitle}>{task.title}</h3>
            </div>
            <div style={styles.cardBody}>
              {task.desc && <p style={styles.taskDesc}>{task.desc}</p>}
              <C />
            </div>
          </div>
        );
      })}
    </div>
  );
}