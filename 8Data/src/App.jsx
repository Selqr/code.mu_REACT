import { useState } from "react";

// ============================================================
// Задание 1 — Добавление в массив
// ============================================================
function Task1() {
  const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
  const [input, setInput] = useState("");

  function addNumber() {
    setNotes([...notes, notes.length + 1]);
  }

  function addFromInput() {
    if (input.trim() !== "") {
      setNotes([...notes, input]);
      setInput("");
    }
  }

  return (
    <div>
      <ul>
        {notes.map((note, i) => <li key={i}>{note}</li>)}
      </ul>

      <button onClick={addNumber}>Добавить число</button>

      <div>
        <input value={input} onChange={e => setInput(e.target.value)} />
        <button onClick={addFromInput}>Добавить из инпута</button>
      </div>
    </div>
  );
}

// ============================================================
// Задание 2 — Операции над массивом
// ============================================================
function Task2() {
  const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
  const [input, setInput] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);

  function square(index) {
    const copy = [...notes];
    copy[index] = copy[index] ** 2;
    setNotes(copy);
  }

  function remove(index) {
    setNotes(notes.filter((_, i) => i !== index));
  }

  function select(index) {
    setInput(notes[index]);
    setSelectedIndex(index);
  }

  function updateValue() {
    if (selectedIndex !== null) {
      const copy = [...notes];
      copy[selectedIndex] = input;
      setNotes(copy);
    }
  }

  function reverse() {
    setNotes([...notes].reverse());
  }

  return (
    <div>
      <ul>
        {notes.map((note, i) => (
          <li key={i} onClick={() => square(i)}>
            {note}
            <button onClick={(e) => { e.stopPropagation(); remove(i); }}>
              ❌
            </button>
            <button onClick={(e) => { e.stopPropagation(); select(i); }}>
              ✏️
            </button>
          </li>
        ))}
      </ul>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onBlur={updateValue}
      />

      <button onClick={reverse}>Перевернуть</button>
    </div>
  );
}

// ============================================================
// Задание 3 — Массив объектов (добавление)
// ============================================================
const initNotes = [
  { id: 1, prop1: "value11", prop2: "value12", prop3: "value13" },
  { id: 2, prop1: "value21", prop2: "value22", prop3: "value23" },
];

function Task3() {
  const [notes, setNotes] = useState(initNotes);
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [p3, setP3] = useState("");

  function addEmpty() {
    setNotes([...notes, {
      id: Date.now(),
      prop1: "new1",
      prop2: "new2",
      prop3: "new3",
    }]);
  }

  function addFromInputs() {
    setNotes([...notes, {
      id: Date.now(),
      prop1: p1,
      prop2: p2,
      prop3: p3,
    }]);

    setP1(""); setP2(""); setP3("");
  }

  return (
    <div>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            {note.prop1} | {note.prop2} | {note.prop3}
          </li>
        ))}
      </ul>

      <button onClick={addEmpty}>Добавить объект</button>

      <div>
        <input value={p1} onChange={e => setP1(e.target.value)} />
        <input value={p2} onChange={e => setP2(e.target.value)} />
        <input value={p3} onChange={e => setP3(e.target.value)} />
        <button onClick={addFromInputs}>Добавить из инпутов</button>
      </div>
    </div>
  );
}

// ============================================================
// Задание 4 — Операции с объектами
// ============================================================
function Task4() {
  const [notes, setNotes] = useState(initNotes);
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [p3, setP3] = useState("");
  const [currentId, setCurrentId] = useState(null);

  function remove(id) {
    setNotes(notes.filter(n => n.id !== id));
  }

  function load(note) {
    setP1(note.prop1);
    setP2(note.prop2);
    setP3(note.prop3);
    setCurrentId(note.id);
  }

  function save() {
    setNotes(notes.map(note => {
      if (note.id === currentId) {
        return { ...note, prop1: p1, prop2: p2, prop3: p3 };
      }
      return note;
    }));
  }

  return (
    <div>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            {note.prop1} | {note.prop2} | {note.prop3}

            <button onClick={() => remove(note.id)}>❌</button>
            <button onClick={() => load(note)}>✏️</button>
          </li>
        ))}
      </ul>

      <input value={p1} onChange={e => setP1(e.target.value)} />
      <input value={p2} onChange={e => setP2(e.target.value)} />
      <input value={p3} onChange={e => setP3(e.target.value)} />
      <button onClick={save}>Сохранить</button>
    </div>
  );
}

// ============================================================
// Задание 5 — Показ/скрытие описания
// ============================================================
function Task5() {
  const [notes, setNotes] = useState([
    { id: 1, name: "name1", desc: "long description 1", show: false },
    { id: 2, name: "name2", desc: "long description 2", show: false },
    { id: 3, name: "name3", desc: "long description 3", show: false },
  ]);

  function toggle(id) {
    setNotes(notes.map(note => {
      if (note.id === id) {
        return { ...note, show: !note.show };
      }
      return note;
    }));
  }

  return (
    <div>
      {notes.map(note => (
        <p key={note.id}>
          {note.name}
          {note.show && <i> — {note.desc}</i>}
          <button onClick={() => toggle(note.id)}>
            {note.show ? "Скрыть" : "Показать"}
          </button>
        </p>
      ))}
    </div>
  );
}

// ============================================================
// Данные заданий
// ============================================================
const TASKS = [
  { num: 1, title: "Добавление в массив", component: Task1 },
  { num: 2, title: "Операции над массивом", component: Task2 },
  { num: 3, title: "Добавление объектов", component: Task3 },
  { num: 4, title: "Операции с объектами", component: Task4 },
  { num: 5, title: "Показ/скрытие данных", component: Task5 },
];

// ============================================================
// Стили (оставил твои)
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
// App
// ============================================================
export default function App() {
  return (
    <div style={styles.page}>
      <h1 style={styles.pageTitle}>Данные</h1>

      {TASKS.map(task => {
        const C = task.component;
        return (
          <div key={task.num} style={styles.card}>
            <div style={styles.cardHeader}>
              Задание {task.num} — {task.title}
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