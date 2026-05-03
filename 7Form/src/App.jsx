import { useState } from "react";

// ============================================================
// Задание 1 — Инпуты
// ============================================================
function Task1() {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");

  return (
    <div>
      <input value={value1} onChange={event => setValue1(event.target.value)} placeholder="Инпут 1" />
      <p>Текст 1: {value1}</p>
      <input value={value2} onChange={event => setValue2(event.target.value)} placeholder="Инпут 2" />
      <p>Текст 2: {value2}</p>
    </div>
  );
}

// ============================================================
// Задание 2 — Изменение данных инпута при выводе
// ============================================================
function Task2() {
  const [value, setValue] = useState("");

  return (
    <div>
      <input value={value} onChange={event => setValue(event.target.value)} placeholder="Введите текст" />
      <p>Количество символов: {value.length}</p>
    </div>
  );
}

// ============================================================
// Задание 3 — Изменение данных с помощью функции
// ============================================================
function Task3() {
  const [age, setAge] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  function getBirthYear(age) {
    return new Date().getFullYear() - age;
  }

  function toCelsius(f) {
    return (((f - 32) * 5) / 9).toFixed(2);
  }

  return (
    <div>
      <p>Введите возраст:</p>
      <input value={age} onChange={event => setAge(event.target.value)} placeholder="Возраст" />
      <p>Год рождения: {age ? getBirthYear(age) : "—"}</p>

      <p>Введите градусы Фаренгейта:</p>
      <input value={fahrenheit} onChange={event => setFahrenheit(event.target.value)} placeholder="°F" />
      <p>Градусы Цельсия: {fahrenheit ? toCelsius(fahrenheit) : "—"} °C</p>
    </div>
  );
}

// ============================================================
// Задание 4 — Работа с несколькими инпутами
// ============================================================
function Task4() {
  const [v1, setV1] = useState(0);
  const [v2, setV2] = useState(0);
  const [v3, setV3] = useState(0);
  const [v4, setV4] = useState(0);
  const [v5, setV5] = useState(0);

  const avg = ((+v1 + +v2 + +v3 + +v4 + +v5) / 5).toFixed(2);

  return (
    <div>
      <input value={v1} onChange={e => setV1(e.target.value)} placeholder="Число 1" />
      <input value={v2} onChange={e => setV2(e.target.value)} placeholder="Число 2" />
      <input value={v3} onChange={e => setV3(e.target.value)} placeholder="Число 3" />
      <input value={v4} onChange={e => setV4(e.target.value)} placeholder="Число 4" />
      <input value={v5} onChange={e => setV5(e.target.value)} placeholder="Число 5" />
      <p>Среднее арифметическое: {avg}</p>
    </div>
  );
}

// ============================================================
// Задание 5 — Обработка данных по нажатию на кнопку
// ============================================================
function Task5() {
  const [v1, setV1] = useState("");
  const [v2, setV2] = useState("");
  const [result, setResult] = useState(null);
  const [label, setLabel] = useState("");

  function handleSum() {
    setResult(Number(v1) + Number(v2));
    setLabel("Сумма");
  }

  function handleMul() {
    setResult(Number(v1) * Number(v2));
    setLabel("Произведение");
  }

  return (
    <div>
      <input value={v1} onChange={e => setV1(e.target.value)} placeholder="Число 1" />
      <input value={v2} onChange={e => setV2(e.target.value)} placeholder="Число 2" />
      <button onClick={handleSum}>Сумма</button>
      <button onClick={handleMul}>Произведение</button>
      <p>{label && result !== null ? `${label}: ${result}` : ""}</p>
    </div>
  );
}

// ============================================================
// Задание 6 — Работа с textarea
// ============================================================
function Task6() {
  const [text, setText] = useState("");
  const [numbers, setNumbers] = useState("");

  const cyrToLat = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i",
    й: "j", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t",
    у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "",
    э: "e", ю: "yu", я: "ya",
  };

  function transliterate(str) {
    return str.split("").map(ch => {
      const low = ch.toLowerCase();
      const lat = cyrToLat[low];
      if (lat === undefined) return ch;
      return ch === ch.toUpperCase() ? lat.toUpperCase() : lat;
    }).join("");
  }

  const sum = numbers.split("\n").reduce((acc, line) => {
    const num = parseFloat(line);
    return acc + (isNaN(num) ? 0 : num);
  }, 0);

  return (
    <div>
      <p>Введите текст (транслит):</p>
      <textarea value={text} onChange={e => setText(e.target.value)} rows={3} />
      <p>Транслит: {transliterate(text)}</p>

      <p>Введите числа (каждое с новой строки):</p>
      <textarea value={numbers} onChange={e => setNumbers(e.target.value)} rows={3} placeholder={"1\n2\n3"} />
      <p>Сумма чисел: {sum}</p>
    </div>
  );
}

// ============================================================
// Задание 7 — Работа с checkbox
// ============================================================
function Task7() {
  const [agreed, setAgreed] = useState(false);
  const [html, setHtml] = useState(false);
  const [css, setCss] = useState(false);
  const [js, setJs] = useState(false);

  return (
    <div>
      <label>
        <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />
        {" "}Согласен с условиями
      </label>
      <p>{agreed ? "Добро пожаловать!" : "До свидания!"}</p>

      <p>Выберите языки, которые вы знаете:</p>
      <label><input type="checkbox" checked={html} onChange={() => setHtml(!html)} /> HTML</label>
      {" "}
      <label><input type="checkbox" checked={css} onChange={() => setCss(!css)} /> CSS</label>
      {" "}
      <label><input type="checkbox" checked={js} onChange={() => setJs(!js)} /> JS</label>
      <p>HTML: {html ? "знаю" : "не знаю"}</p>
      <p>CSS: {css ? "знаю" : "не знаю"}</p>
      <p>JS: {js ? "знаю" : "не знаю"}</p>
    </div>
  );
}

// ============================================================
// Задание 8 — Чекбоксы и условный рендеринг
// ============================================================
function Task8() {
  const [isAdult, setIsAdult] = useState(false);
  const [visible, setVisible] = useState(true);

  let content;
  if (isAdult) {
    content = (
      <div>
        <h2>Ура, вам уже есть 18</h2>
        <p>здесь расположен контент только для взрослых</p>
      </div>
    );
  } else {
    content = (
      <div>
        <p>увы, вам еще нет 18 лет :(</p>
      </div>
    );
  }

  return (
    <div>
      <label>
        <input type="checkbox" checked={isAdult} onChange={() => setIsAdult(!isAdult)} />
        {" "}Мне уже есть 18 лет
      </label>
      {content}

      <label>
        <input type="checkbox" checked={visible} onChange={() => setVisible(!visible)} />
        {" "}Показать абзац
      </label>
      {visible && <p>Этот абзац виден, когда чекбокс отмечен.</p>}
    </div>
  );
}

// ============================================================
// Задание 9 — Работа с select
// ============================================================
function Task9() {
  const [city, setCity] = useState("");

  return (
    <div>
      <select value={city} onChange={e => setCity(e.target.value)}>
        <option value="">— выберите город —</option>
        <option value="Москва">Москва</option>
        <option value="Санкт-Петербург">Санкт-Петербург</option>
        <option value="Казань">Казань</option>
        <option value="Новосибирск">Новосибирск</option>
      </select>
      <p>Ваш выбор: {city || "не выбрано"}</p>
    </div>
  );
}

// ============================================================
// Задание 10 — Пункты селекта из массива
// ============================================================
function Task10() {
  const cities = ["Москва", "Санкт-Петербург", "Казань", "Новосибирск", "Екатеринбург"];
  const [value, setValue] = useState("");

  const options = cities.map((city, index) => (
    <option key={index}>{city}</option>
  ));

  return (
    <div>
      <select value={value} onChange={e => setValue(e.target.value)}>
        <option value="">— выберите город —</option>
        {options}
      </select>
      <p>Ваш выбор: {value || "не выбрано"}</p>
    </div>
  );
}

// ============================================================
// Задание 11 — Атрибуты value в селекте
// ============================================================
function Task11() {
  const [value, setValue] = useState("");

  return (
    <div>
      <select value={value} onChange={e => setValue(e.target.value)}>
        <option value="">— выберите группу —</option>
        <option value="1">от 0 до 12 лет</option>
        <option value="2">от 13 до 17 лет</option>
        <option value="3">от 18 до 25 лет</option>
        <option value="4">старше 25 лет</option>
      </select>
      <p>
        {value === "1" && "Вы ребёнок (0–12 лет)"}
        {value === "2" && "Вы подросток (13–17 лет)"}
        {value === "3" && "Вы молодой взрослый (18–25 лет)"}
        {value === "4" && "Вы взрослый (старше 25 лет)"}
      </p>
    </div>
  );
}

// ============================================================
// Задание 12 — Работа с radio
// ============================================================
function Task12() {
  const [lang, setLang] = useState("");

  function changeHandler(event) {
    setLang(event.target.value);
  }

  return (
    <div>
      <label>
        <input type="radio" name="lang" value="JavaScript" checked={lang === "JavaScript"} onChange={changeHandler} />
        {" "}JavaScript
      </label>
      {" "}
      <label>
        <input type="radio" name="lang" value="Python" checked={lang === "Python"} onChange={changeHandler} />
        {" "}Python
      </label>
      {" "}
      <label>
        <input type="radio" name="lang" value="Java" checked={lang === "Java"} onChange={changeHandler} />
        {" "}Java
      </label>
      <p>Ваш выбор: {lang || "не выбрано"}</p>
      {lang === "JavaScript" && <p>Отличный выбор! JavaScript — лучший язык!</p>}
    </div>
  );
}

// ============================================================
// Задание 13 — Значения по умолчанию
// ============================================================
function Task13() {
  const [value] = useState("значение по умолчанию");
  const [checked] = useState(true);

  return (
    <div>
      <p>defaultValue в инпуте:</p>
      <input defaultValue={value} />
      <p>defaultChecked в чекбоксе:</p>
      <input type="checkbox" defaultChecked={checked} />
    </div>
  );
}

// ============================================================
// Задание 14 — Привязка инпутов к массиву
// ============================================================
function getSum(arr) {
  let sum = 0;
  for (const elem of arr) sum += +elem;
  return sum;
}

function Task14() {
  const [notes, setNotes] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  function changeHandler(index, event) {
    setNotes([...notes.slice(0, index), event.target.value, ...notes.slice(index + 1)]);
  }

  const inputs = notes.map((note, index) => (
    <input
      key={index}
      value={note}
      onChange={event => changeHandler(index, event)}
    />
  ));

  const avg = (getSum(notes) / notes.length).toFixed(2);

  return (
    <div>
      {inputs}
      <p>Среднее арифметическое: {avg}</p>
    </div>
  );
}

// ============================================================
// Задание 15 — Привязка инпутов к объекту
// ============================================================
const initDate = { year: 2025, month: 12, day: 31 };

function Task15() {
  const [date, setDate] = useState(initDate);

  function handleChange(prop, event) {
    setDate({ ...date, [prop]: event.target.value });
  }

  const dayNames = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
  const dayOfWeek = dayNames[new Date(date.year, date.month - 1, date.day).getDay()];

  return (
    <div>
      <p>Год: <input value={date.year} onChange={e => handleChange("year", e)} /></p>
      <p>Месяц: <input value={date.month} onChange={e => handleChange("month", e)} /></p>
      <p>День: <input value={date.day} onChange={e => handleChange("day", e)} /></p>
      <p>
        Дата: {date.year}-{String(date.month).padStart(2, "0")}-{String(date.day).padStart(2, "0")}
      </p>
      <p>День недели: {dayOfWeek}</p>
    </div>
  );
}

// ============================================================
// Данные заданий
// ============================================================
const TASKS = [
  { num: 1, title: "Работа с инпутами", component: Task1 },
  { num: 2, title: "Изменение данных при выводе", component: Task2 },
  { num: 3, title: "Изменение данных с помощью функции", component: Task3 },
  { num: 4, title: "Работа с несколькими инпутами", component: Task4 },
  { num: 5, title: "Обработка данных по нажатию кнопки", component: Task5 },
  { num: 6, title: "Работа с textarea", component: Task6 },
  { num: 7, title: "Работа с checkbox", component: Task7 },
  { num: 8, title: "Чекбоксы и условный рендеринг", component: Task8 },
  { num: 9, title: "Работа с select", component: Task9 },
  { num: 10, title: "Пункты селекта из массива", component: Task10 },
  { num: 11, title: "Атрибуты value в селекте", component: Task11 },
  { num: 12, title: "Работа с radio", component: Task12 },
  { num: 13, title: "Значения по умолчанию", component: Task13 },
  { num: 14, title: "Привязка инпутов к массиву", component: Task14 },
  { num: 15, title: "Привязка инпутов к объекту", component: Task15 },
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
      <h1 style={styles.pageTitle}>Формы</h1>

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
