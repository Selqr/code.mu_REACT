import { useState } from "react";

// ============================================================
// БАЗОВЫЕ КОМПОНЕНТЫ
// ============================================================

export function UserSimple() {
    return <p>Это пользователь</p>;
}

export function Employee({ name, surname, patronymic, salary }) {
    return (
        <p>
            {surname} {name} {patronymic} — {salary}$
        </p>
    );
}

export function Product({ name, cost }) {
    return (
        <p>
            {name} — {cost}$
        </p>
    );
}

// ============================================================
// ТАБЛИЧНЫЕ КОМПОНЕНТЫ
// ============================================================

export function UserRow({ name, surn, age }) {
    return (
        <tr>
            <td>{name}</td>
            <td>{surn}</td>
            <td>{age}</td>
        </tr>
    );
}

// ============================================================
// СЛОЖНЫЕ КОМПОНЕНТЫ
// ============================================================

export function UserCard({ id, name, surname, age }) {
    return (
        <p>
            #{id} {name} {surname} — {age}
        </p>
    );
}

export function UserBan({ id, name, isBanned, banUser }) {
    return (
        <p>
            {name} — {isBanned ? "Забанен" : "Активен"}
            {!isBanned && (
                <button onClick={() => banUser(id)}>Бан</button>
            )}
        </p>
    );
}

export function UserEdit({ id, name, isEdit, toggle, edit }) {
    return (
        <div>
            {isEdit ? (
                <input value={name} onChange={e => edit(id, e.target.value)} />
            ) : (
                <span>{name}</span>
            )}
            <button onClick={() => toggle(id)}>
                {isEdit ? "Сохранить" : "Редактировать"}
            </button>
        </div>
    );
}

export function UserField({ id, value, field, edit }) {
    return (
        <input value={value} onChange={e => edit(id, field, e.target.value)} />
    );
}

export function EditableCell({ id, value, field, change }) {
    const [editMode, setEditMode] = useState(false);

    return (
        <td>
            {editMode ? (
                <input
                    value={value}
                    onChange={e => change(id, field, e.target.value)}
                    onBlur={() => setEditMode(false)}
                />
            ) : (
                <span onClick={() => setEditMode(true)}>{value}</span>
            )}
        </td>
    );
}