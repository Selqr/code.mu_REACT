import { useState } from "react";
import {
  UserSimple,
  Employee,
  Product,
  UserRow,
  UserCard,
  UserBan,
  UserEdit,
  UserField,
  EditableCell,
} from "./components";

// ============================================================
// TASK 1
// ============================================================
function Task1() {
  return (
    <div>
      <UserSimple />
    </div>
  );
}

// ============================================================
// TASK 2
// ============================================================
function Task2() {
  return (
    <div>
      <UserSimple />
      <UserSimple />
      <UserSimple />
    </div>
  );
}

// ============================================================
// TASK 3
// ============================================================
function Task3() {
  return (
    <div>
      <Employee name="Иван" surname="Иванов" patronymic="Иванович" salary="1000" />
      <Employee name="Петр" surname="Петров" patronymic="Петрович" salary="1200" />
      <Employee name="Сергей" surname="Сергеев" patronymic="Сергеевич" salary="1500" />
    </div>
  );
}

// ============================================================
// TASK 4
// ============================================================
function Task4() {
  const name = "product1";
  const cost = 100;

  return (
    <div>
      <Product name={name} cost={cost} />
    </div>
  );
}

// ============================================================
// TASK 5
// ============================================================
function Task5() {
  const users = [
    { id: 1, name: "user1", surn: "surn1", age: 30 },
    { id: 2, name: "user2", surn: "surn2", age: 31 },
    { id: 3, name: "user3", surn: "surn3", age: 32 },
  ];

  return (
    <table border="1">
      <tbody>
        {users.map(user => (
          <UserRow key={user.id} {...user} />
        ))}
      </tbody>
    </table>
  );
}

// ============================================================
// TASK 6
// ============================================================
function Task6() {
  const [users] = useState([
    { id: 1, name: "user1", surname: "surn1", age: 30 },
    { id: 2, name: "user2", surname: "surn2", age: 31 },
  ]);

  return (
    <div>
      {users.map(user => (
        <UserCard key={user.id} {...user} />
      ))}
    </div>
  );
}

// ============================================================
// TASK 7
// ============================================================
function Task7() {
  const [users, setUsers] = useState([
    { id: 1, name: "user1", isBanned: false },
    { id: 2, name: "user2", isBanned: false },
  ]);

  function banUser(id) {
    setUsers(users.map(u =>
      u.id === id ? { ...u, isBanned: true } : u
    ));
  }

  return (
    <div>
      {users.map(user => (
        <UserBan key={user.id} {...user} banUser={banUser} />
      ))}
    </div>
  );
}

// ============================================================
// TASK 8
// ============================================================
function Task8() {
  const [users, setUsers] = useState([
    { id: 1, name: "user1", isEdit: false },
    { id: 2, name: "user2", isEdit: false },
  ]);

  function toggle(id) {
    setUsers(users.map(u =>
      u.id === id ? { ...u, isEdit: !u.isEdit } : u
    ));
  }

  function edit(id, value) {
    setUsers(users.map(u =>
      u.id === id ? { ...u, name: value } : u
    ));
  }

  return (
    <div>
      {users.map(user => (
        <UserEdit key={user.id} {...user} toggle={toggle} edit={edit} />
      ))}
    </div>
  );
}

// ============================================================
// TASK 9
// ============================================================
function Task9() {
  const [users, setUsers] = useState([
    { id: 1, name: "user1", age: 30 },
  ]);

  function edit(id, field, value) {
    setUsers(users.map(u =>
      u.id === id ? { ...u, [field]: value } : u
    ));
  }

  return (
    <div>
      {users.map(u => (
        <div key={u.id}>
          <UserField id={u.id} value={u.name} field="name" edit={edit} />
          <UserField id={u.id} value={u.age} field="age" edit={edit} />
        </div>
      ))}
    </div>
  );
}

// ============================================================
// TASK 10
// ============================================================
function Task10() {
  const [users, setUsers] = useState([
    { id: 1, name: "user1", age: 30 },
    { id: 2, name: "user2", age: 31 },
  ]);

  function change(id, field, value) {
    setUsers(users.map(u =>
      u.id === id ? { ...u, [field]: value } : u
    ));
  }

  return (
    <table border="1">
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <EditableCell {...u} field="name" change={change} value={u.name} />
            <EditableCell {...u} field="age" change={change} value={u.age} />
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ============================================================
// APP
// ============================================================
const TASKS = [
  { num: 1, title: "Базовый компонент", component: Task1 },
  { num: 2, title: "Несколько компонентов", component: Task2 },
  { num: 3, title: "Пропсы", component: Task3 },
  { num: 4, title: "Передача переменных", component: Task4 },
  { num: 5, title: "Таблица пользователей", component: Task5 },
  { num: 6, title: "Стейт + дочерний компонент", component: Task6 },
  { num: 7, title: "Изменение родителя", component: Task7 },
  { num: 8, title: "Редактирование", component: Task8 },
  { num: 9, title: "Вложенные компоненты", component: Task9 },
  { num: 10, title: "Локальный режим редактирования", component: Task10 },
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
};
export default function App() {
  return (
    <div style={styles.page}>
      <h1 style={styles.pageTitle}>Компоненты</h1>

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